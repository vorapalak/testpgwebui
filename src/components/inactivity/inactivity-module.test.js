describe('Inactivity Module', function () {
  var scope
      , $state
      , $sessionStorage
      , inactivityService
      , userProfileService
      , apiFactory
      , $controller
      , idle
      , gmService
      , $promise

  beforeEach(module('inactivityModule'))

  beforeEach(inject(function(_$controller_, $rootScope, $q) {
    idle = jasmine.createSpy()
    $controller = _$controller_
    scope = $rootScope.$new()
    $state = jasmine.createSpyObj('$state',['go'])
    apiFactory = jasmine.createSpyObj('apiFactory', ['timeoutLogout'])
    inactivityService = { inactivity: false }
    userProfileService = jasmine.createSpyObj('userProfileService',['clearAllSessionStorage'])
    gmService = jasmine.createSpyObj('gmService',['addMessage'])
    $promise = jasmine.createSpyObj('$promise', ['then'])
    $sessionStorage = {isIpAdminLogin: false}
  }))

  beforeEach(function () {
    ctrl = $controller('InactivityController', {
      $scope: scope
      , Idle: idle
      , $state: $state
      , $sessionStorage: $sessionStorage
      , inactivityService: inactivityService
      , userProfileService: userProfileService
      , apiFactory: apiFactory
      , globalMessagesService: gmService
    })

    apiFactory.timeoutLogout.and.returnValue({ $promise: $promise })
    spyOn(scope, '$broadcast').and.callThrough()
  })

  describe('IdleTimeout was called with "LoginPage" user', function () {
    describe('Success', function () {
      beforeEach(function () {
        $promise.then.and.callFake(function (success, error) {
          success()
        })
        scope.$broadcast('IdleTimeout')
      })

      it('check all dependencies', function () {
        expect(apiFactory.timeoutLogout).toHaveBeenCalled()
        expect(userProfileService.clearAllSessionStorage).toHaveBeenCalled()
        expect($state.go).toHaveBeenCalledWith('login')
        expect(inactivityService.inactivity).toBe(false)
      })
    })

    describe('Error', function () {
      beforeEach(function () {
        $promise.then.and.callFake(function (success, error) {
          error()
        })
        scope.$broadcast('IdleTimeout')
      })

      it('check all dependencies', function () {
        expect(apiFactory.timeoutLogout).toHaveBeenCalled()
        expect(gmService.addMessage).toHaveBeenCalledWith("An error occured while logging out.", 'error')
        expect(userProfileService.clearAllSessionStorage).toHaveBeenCalled()
        expect($state.go).toHaveBeenCalledWith('login')
        expect(inactivityService.inactivity).toBe(false)
      })
    })
  })

  describe('IdleTimeout was called with "IPAdmin" user', function () {
    beforeEach(function () {
      $sessionStorage.isIpAdminLogin = true;      
    })

    describe('Success', function () {
      beforeEach(function () {
        $promise.then.and.callFake(function (success, error) {
          success()
        })
        scope.$broadcast('IdleTimeout')
      })

      it('check all dependencies', function () {
        expect(apiFactory.timeoutLogout).toHaveBeenCalled()
        expect(userProfileService.clearAllSessionStorage).toHaveBeenCalled()
        expect($state.go).toHaveBeenCalledWith('logout')
        expect(inactivityService.inactivity).toBe(true)
      })
    })

    describe('Error', function () {
      beforeEach(function () {
        $promise.then.and.callFake(function (success, error) {
          error()
        })
        scope.$broadcast('IdleTimeout')
      })

      it('check all dependencies', function () {
        expect(apiFactory.timeoutLogout).toHaveBeenCalled()
        expect(gmService.addMessage).toHaveBeenCalledWith("An error occured while logging out.", 'error')
        expect(userProfileService.clearAllSessionStorage).toHaveBeenCalled()
        expect($state.go).toHaveBeenCalledWith('logout')
        expect(inactivityService.inactivity).toBe(true)
      })
    })
  })
})
