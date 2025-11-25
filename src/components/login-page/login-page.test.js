describe('login page', function () {
  var constructor, $scope,
    userProfileService,
    $sessionStorage,
    rootScope,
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
    licenseAgreementService,
    tokenCallback

  beforeEach(module('loginModule'))

  beforeEach(inject(function (_$controller_, $rootScope) {
    constructor = _$controller_
    rootScope = $rootScope
    $scope = $rootScope.$new()
    userProfileService = jasmine.createSpyObj('userProfileService', ['clearAllSessionStorage'])
    apiFactory = jasmine.createSpyObj('apiFactory', ['token', 'getAccountDetails', 'accounts'])
    gmService = jasmine.createSpyObj('gmService', ['addMessage'])
    $location = jasmine.createSpyObj('$location', ['search'])
    accountSelectService = jasmine.createSpyObj('accountSelectService', ['openModal', 'switchAccount'])
    Idle = jasmine.createSpyObj('Idle', ['watch'])
    heartBeatService = jasmine.createSpyObj('heartBeatService', ['stopHeartbeat', 'startHeartbeat'])
    $ = jasmine.createSpyObj('$', ['param'])
    licenseAgreementService = jasmine.createSpyObj('licenseAgreementService', ['validate'])

    apiFactory.token.and.returnValue({
      $promise: {
        then: function (c) {
          tokenCallback = c
        }
      }
    })

    $sessionStorage = {}
    $.param.and.returnValue('token=token')

    $scope = {
      loginForm: {
        emailInput: {$dirty: false},
        passwordInput: {$dirty: false}
      }
    }
  }))

  describe('login with token (IP)', function () {
    it('licenseAgreementService should be called', function () {
      $location.search.and.returnValue({accessToken: 'token'})
      construct()
      tokenCallback({header: {access_token: 'token'}})
      expect(licenseAgreementService.validate).toHaveBeenCalled()
    })
  })

  describe('login page', function () {
    it('licenseAgreementService should be called', function () {
      $location.search.and.returnValue({accessToken: null})
      var controller = construct()
      controller.authenticateSubmit('user', 'pass')
      tokenCallback({header: {access_token: 'token'}})
      expect(licenseAgreementService.validate).toHaveBeenCalled()
    })
  })

  function construct () {
    return constructor('LoginController', {
      $scope: $scope,
      userProfileService: userProfileService,
      $sessionStorage: $sessionStorage,
      $rootScope: rootScope,
      apiFactory: apiFactory,
      userProfileApi: userProfileApi,
      $state: $state,
      boardService: boardService,
      globalMessagesService: gmService,
      $location: $location,
      $http: $http,
      accountSelectService: accountSelectService,
      Idle: Idle,
      heartBeatService: heartBeatService,
      $: $,
      licenseAgreementService: licenseAgreementService
    })
  }
})
