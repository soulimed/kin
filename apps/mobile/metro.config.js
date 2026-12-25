const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [monorepoRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

const qsCjsShim = path.resolve(projectRoot, 'query-string-cjs.js');
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'query-string' && !context.originModulePath.endsWith('query-string-cjs.js')) {
    return { filePath: qsCjsShim, type: 'sourceFile' };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
