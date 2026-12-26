// Expo config plugin: iOS 27 UIScene lifecycle support for React Native 0.76.
//
// RN 0.76 creates windows with initWithFrame: (pre-scene API). iOS 27 SDK
// requires UIScene lifecycle. This plugin patches AppDelegate.mm during
// expo prebuild to:
//   1. Import RCTRootViewFactory.h (needed for rootViewFactory access)
//   2. Disable automatic window creation in didFinishLaunchingWithOptions
//   3. Add scene:willConnectToSession: that creates window via initWithWindowScene:
//
// Supported: Expo SDK 52, React Native 0.76, Xcode 27+, iOS 27+.
// Remove when React Native adds native scene lifecycle support (expected RN 0.78+).

const { withAppDelegate } = require('@expo/config-plugins');

const SCENE_DELEGATE_CODE = `
#pragma mark - UISceneDelegate (iOS 27 scene lifecycle)

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)connectionOptions
{
  if (![scene isKindOfClass:[UIWindowScene class]]) {
    return;
  }
  UIWindowScene *windowScene = (UIWindowScene *)scene;

  AppDelegate *originalDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;

  UIView *rootView = [originalDelegate.rootViewFactory viewWithModuleName:originalDelegate.moduleName
                                                       initialProperties:originalDelegate.initialProps
                                                           launchOptions:nil];

  UIWindow *window = [[UIWindow alloc] initWithWindowScene:windowScene];
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  window.rootViewController = rootViewController;
  [window makeKeyAndVisible];

  originalDelegate.window = window;
}`;

function withIosSceneDelegate(config) {
  return withAppDelegate(config, (c) => {
    let contents = c.modResults.contents;

    if (contents.includes('scene:willConnectToSession:')) {
      return c;
    }

    // Add RCTRootViewFactory import if not present
    if (!contents.includes('RCTRootViewFactory.h')) {
      contents = contents.replace(
        '#import <React/RCTBundleURLProvider.h>',
        '#import <React/RCTBundleURLProvider.h>\n#import <RCTRootViewFactory.h>'
      );
    }

    // Disable automatic window creation
    contents = contents.replace(
      'self.initialProps = @{};',
      'self.initialProps = @{};\n  self.automaticallyLoadReactNativeWindow = NO;'
    );

    // Insert scene delegate method before sourceURLForBridge
    contents = contents.replace(
      '- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge',
      SCENE_DELEGATE_CODE + '\n\n- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge'
    );

    c.modResults.contents = contents;
    return c;
  });
}

module.exports = withIosSceneDelegate;
