const { shareAll, share, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  remotes: {
    "mfeApp": "",
  },

  shared: share({
    // Angular 核心：一定要 singleton + strictVersion
    '@angular/core': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/common/http': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: true, requiredVersion: 'auto' },

    // RxJS：也建議 singleton + strictVersion
    rxjs: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
  }),

});
