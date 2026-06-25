// Node.js removed util.isObject in v16+.
// @nestjs/cli v9.1.5 still uses it internally.
// See: node_modules/@nestjs/cli/lib/compiler/plugins-loader.js:10
const util = require('util');
if (typeof util.isObject !== 'function') {
    util.isObject = function (v) {
        return v !== null && typeof v === 'object' && !Array.isArray(v);
    };
}
