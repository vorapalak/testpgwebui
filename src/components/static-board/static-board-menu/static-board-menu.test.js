describe('directive: staticBoardMenu', function () {
  var $scope, $rootScope, dashboardTypeId, dashboardName, controller, _, session

  beforeEach(
    module('staticBoardMenuModule', function ($provide) {
      session = { staticBoards: [{dashboardTypeId: 2, dashboardName: 'Patient Satisfaction'},
        {dashboardTypeId: 3, dashboardName: 'NSAT'},
        {dashboardTypeId: 4, dashboardName: 'NSCI'}],
        userProfile: {isMagnetAuthorized: true,
          isMagnetSuppressed: true}}

      $provide.value('$sessionStorage', session)

      _ = jasmine.createSpyObj('_', ['filter'])

      $provide.service('$state', function () {
        this.go = jasmine.createSpy()
      })
    })
  )

  beforeEach(inject(function (_$compile_, _$rootScope_, _$controller_) {
    $rootScope = _$rootScope_
    $scope = $rootScope.$new()

    controller = _$controller_('StaticBoardMenuController', {
      '$scope': $scope,
      '_': _
    })
  }))

  it('staticWidgetHeader/should compute page title', inject(function ($sessionStorage, $state) {
    dashboardTypeId = $sessionStorage.staticBoards[0].dashboardTypeId
    dashboardName = $sessionStorage.staticBoards[0].dashboardName
    controller.goToStaticBoard(dashboardTypeId, dashboardName)
    expect($state.go).toHaveBeenCalled()
    expect($rootScope.pageTitle).toEqual('Patient Satisfaction - Press Ganey Online')
  }))


  describe('$watch', function () {
    beforeEach(function () {

    })
    it('Should call the filter', function () {
      $scope.$digest()
      $scope.$apply()
      expect(_.filter).toHaveBeenCalled()
    })
  })
})
