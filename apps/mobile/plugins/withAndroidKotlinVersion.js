// Expo config plugin: pin Kotlin gradle plugin version for Compose Compiler compat.
//
// expo-modules-core uses Compose Compiler 1.5.15 which requires Kotlin 1.9.25.
// The default expo prebuild declares kotlinVersion as 1.9.25 but doesn't pass it
// to the kotlin-gradle-plugin classpath, letting Gradle resolve 1.9.24 from the
// React Native gradle plugin's transitive dependencies.
//
// This plugin:
//   1. Sets android.kotlinVersion=1.9.25 in gradle.properties
//   2. Pins kotlin-gradle-plugin to $kotlinVersion in build.gradle
//
// Supported: Expo SDK 52, React Native 0.76.
// Remove when expo prebuild templates pin the Kotlin plugin version.

const { withGradleProperties, withProjectBuildGradle } = require('@expo/config-plugins');

function withAndroidKotlinVersion(config) {
  config = withGradleProperties(config, (c) => {
    const props = c.modResults;
    const existing = props.find(p => p.type === 'property' && p.key === 'android.kotlinVersion');
    if (!existing) {
      props.push({ type: 'property', key: 'android.kotlinVersion', value: '1.9.25' });
    }
    return c;
  });

  config = withProjectBuildGradle(config, (c) => {
    c.modResults.contents = c.modResults.contents.replace(
      "classpath('org.jetbrains.kotlin:kotlin-gradle-plugin')",
      'classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:$kotlinVersion")'
    );
    return c;
  });

  return config;
}

module.exports = withAndroidKotlinVersion;
