// CJS shim for query-string v9 ESM module.
// query-string v9 is ESM-only. When Metro bundles it for Hermes,
// require() wraps exports under .default, breaking expo-router's
// __importStar which expects named exports at the top level.
// This shim unwraps .default so stringify/parse are directly accessible.
const qs = require('query-string');
module.exports = qs.default || qs;
