angular.module('loginModule',
  [
    'ngMessages',
    'ngAnimate',
    'ui.router',
    'ui.bootstrap',
    'utilityModule.jquery',
    'licenseAgreementModule.service'
  ])
.config(['$stateProvider', '$urlRouterProvider', function ($stateProvider, $urlRouterProvider) {
  $stateProvider
    .state('login', {
      url: '/login',
      templateUrl: 'components/login-page/login-page.html',
      controller: 'LoginController',
      controllerAs: 'loginVm'
    })
}])
.controller('LoginController', ['$scope',
  'userProfileService',
  '$sessionStorage',
  '$rootScope',
  'apiFactory',
  'userProfileApi',
  '$state',
  'boardService',
  'globalMessagesService',
  '$location',
  '$http',
  'accountSelectService',
  'Idle',
  'heartBeatService',
  'jQuery',
  'licenseAgreementService',
  function ($scope,
    userProfileService,
    $sessionStorage,
    $rootScope,
    apiFactory,
    userProfileApi,
    $state,
    boardService,
    gmService,
    $location,
    $http,
    accountSelectService,
    Idle,
    heartBeatService,
    $,
    licenseAgreementService) {
    var loginVm = this
    var loginInProgressOrSuccess = false
    loginVm.accessToken = $location.search().accessToken

    $rootScope.pageTitle = 'Login - Press Ganey Online'
    $rootScope.pageClass = 'login-page'
    $scope.showLogin = true
    $scope.showBackgroundImage = false
    $scope.date = new Date();

    userProfileService.clearAllSessionStorage()
    heartBeatService.stopHeartbeat()

    if (loginVm.accessToken) {
      $scope.showLogin = false
      $scope.showBackgroundImage =true
      $sessionStorage.isIpAdminLogin = true
      getAuthTokenFromPingFederateToken(loginVm.accessToken)
    }

    loginVm.authenticateSubmit = function (username, password) {
      $scope.loginForm.emailInput.$dirty = true
      $scope.loginForm.passwordInput.$dirty = true
      if (validateFormInputs(username, password)) {
        getTokenApi(username, password)
      }
    }

    loginVm.resetPassSubmit = function (emailAddress) {
      $scope.resetPassForm.resetEmailInput.$dirty = true
    }

    function getAuthTokenFromPingFederateToken (pingFederateToken) {
      var authPayload = $.param({
        'grant_type': 'pf_grant',
        'access_token': pingFederateToken
      })

      apiFactory.token(authPayload)
      .$promise.then(function (data) {
        $sessionStorage.token = angular.copy(data.header.access_token)
        licenseAgreementService.validate(getAccountDetails)
      }, function () {
        gmService.addMessage('The access token is invalid. Please try again.', 'error')
      })
    }

    function accountSelectModalOpen () {
      accountSelectService.openModal().then(
        accountSelectService.switchAccount,
        function () {
          loginInProgressOrSuccess = false
          cleanForm()
        })
    }

    function cleanForm () {
      $scope.emailInput = undefined
      $scope.passwordInput = undefined
      $scope.loginForm.$setPristine()
    }

    function validateFormInputs (username, password) {
      return ((typeof username !== 'undefined') && (typeof password !== 'undefined'))
    }

    function getAccountDetails () {
      apiFactory.getAccountDetails()
      .$promise.then(function (data) {
        var response = data.data.response
        var requestverificationtoken = data.headers.requestverificationtoken
        
        if (typeof response !== 'undefined' && response.systemAccount !== 'undefined' && response.accountDetails !== 'undefined') {
          $sessionStorage.accounts = response.accounts
          $sessionStorage.requestVerificationToken = requestverificationtoken

          OpenAccountSelectorOrSelectAccount(response.selectedAccount);
        }
        else {
          gmService.addMessage('There was a problem verifying the account. Please try again.', 'error')
        }
      }, function () {
        gmService.addMessage('There was a problem verifying the account. Please try again.', 'error')
      })
    }

    function OpenAccountSelectorOrSelectAccount(selectedAccount) {
      apiFactory.getAppId().$promise.then(function(data)
      {
        var appId = parseInt(data.data.response);
        if(appId != 0)
          accountSelectModalOpen();
        else
          accountSelectService.switchAccount(selectedAccount)        
      })
    }

    function getTokenApi (username, password) {
      if (!loginInProgressOrSuccess) {
        loginInProgressOrSuccess = true

        var authPayload = $.param({
          'grant_type': 'password',
          'username': username,
          'password': password
        })

        apiFactory.token(authPayload)
        .$promise.then(function (data) {
          heartBeatService.startHeartbeat()
          loginInProgressOrSuccess = true
          $sessionStorage.token = angular.copy(data.header.access_token)
          Idle.watch()
          licenseAgreementService.validate(getAccountsApi)
        }, function () {
          loginInProgressOrSuccess = false
          gmService.addMessage('The username and/or password seem incorrect. Please try again.', 'error')
        })
      }
    }

    function getAccountsApi () {
      apiFactory.accounts()
      .$promise.then(function (response) {
        $sessionStorage.accounts = response.data.response
        $sessionStorage.requestVerificationToken = response.headers.requestverificationtoken

        if ($sessionStorage.accounts.length === 1) {
          accountSelectService.switchAccount($sessionStorage.accounts[0])
        } else {
          accountSelectModalOpen()
        }
      }, function () {
        gmService.addMessage('An error occured while retrieving accounts. Please try again.', 'error')
      })
    }
  }])
