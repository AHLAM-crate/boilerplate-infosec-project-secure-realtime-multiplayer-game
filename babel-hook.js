const register = require('@babel/register').default;
const path = require('path');

// Register Babel with proper node_modules exclusion
register({
  presets: [['@babel/preset-env', { targets: { node: '12' } }]],
  only: [path.resolve(__dirname, 'tests'), path.resolve(__dirname, 'public')],
  cache: false,
  babelrc: false,
  configFile: false
});
