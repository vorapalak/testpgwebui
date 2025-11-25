describe('wizardFooterController', function () {
  var ctrl
  var scope
  var $controller
  var wizardFooterService = {createShow: true, nextShow: true}
  var wizardContainerService = {activeWizard: {current: { id: 1 }}}

  beforeEach(module('wizardFooterModule.controller'))

  beforeEach(inject(function (_$controller_, $rootScope) {
    $controller = _$controller_
    scope = $rootScope.$new()
  }))

  describe('initialize', function () {
    beforeEach(function () {
      setController()
    })

    it('should be defined with its default values', function () {
      expect(ctrl).toBeDefined()
      expect(ctrl.nextShow).toBe(wizardFooterService.nextShow)
      expect(ctrl.createShow).toBe(wizardFooterService.createShow)
    })
  })

  describe('wizardFooterService changes', function () {
    beforeEach(function () {
      setController()
    })

    beforeEach(function () {
      wizardFooterService.nextShow = false
      wizardFooterService.createShow = false
      scope.$digest()
    })

    it('nextShow should be false', function () {
      expect(ctrl.nextShow).toBe(false)
    })

    it('nextShow on both ctrl and service should be equal', function () {
      expect(ctrl.nextShow).toBe(wizardFooterService.nextShow)
    })

    it('createShow should be false', function () {
      expect(ctrl.createShow).toBe(false)
    })

    it('createShow on both ctrl and service should be equal', function () {
      expect(ctrl.createShow).toBe(wizardFooterService.createShow)
    })
  })

  function setController () {
    ctrl = $controller('wizardFooterController', {
      $rootScope: {},
      $scope: scope,
      $uibModal: {},
      wizardFooterService: wizardFooterService,
      wizardContainerService: wizardContainerService,
      widgetSaveService: {},
      wizardSurveyItemTrendService: {},
      wizardSurveyItemComparisonService: {},
      wizardScorecardTitleService: {},
      wizardBreakoutComparisonService: {},
      wizardSummaryDataTableService: {},
      wizardsGreatestIncreasesDecreasesService: {},
      widgetService: {}
    })
  }
})
