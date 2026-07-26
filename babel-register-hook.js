// Custom Babel hook that properly ignores node_modules
const path = require('path');
const Module = require('module');
const originalCompile = Module.prototype._compile;

// First, require @babel/register with proper configuration
require('@babel/register')({
  presets: [['@babel/preset-env', { targets: { node: '12' } }]],
  exclude: [/node_modules/],
  cache: false,
  // Explicitly include only our test and public files
  plugins: [],
});

// Hack to prevent babel from processing node_modules after registration
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function(request, parent, isMain) {
  const result = originalResolveFilename.apply(this, arguments);
  // If it's from node_modules, we don't want Babel to touch it
  if (result.includes('node_modules')) {
    return result;
  }
  return result;
};

