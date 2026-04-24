const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mf-dashboard',
  filename: "remoteEntry.js",
  exposes: {
    './DashboardPage': './src/app/pages/dashboard/dashboard.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});