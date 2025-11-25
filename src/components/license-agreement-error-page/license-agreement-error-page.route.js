angular.module('licenseAgreementErrorPageModule.route', [])
.config(['$stateProvider',
  function ($stateProvider) {
    $stateProvider.state('eulaErrorPage',
      {
        url: '/eula-error',
        templateUrl: 'components/license-agreement-error-page/license-agreement-error-page.html'
      })
  }
])
