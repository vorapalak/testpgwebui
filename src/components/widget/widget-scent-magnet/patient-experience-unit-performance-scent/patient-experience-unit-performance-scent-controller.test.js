describe('PxUnitPerfScentController', function () {
  const pxWidgetUnit = 6

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj
  var anyFunction = jasmine.any(Function)
  var vm,
    scope,
    controller,
    pxUnitPerfScentService,
    magnetSoiFooterService,
    $sessionStorage,
    breakoutService,
    serviceSelectionService

  var services = [{id: 0, name: 'mock services'}]
  var servicesDefaults = [{serviceId: 0, name: 'mock services'}]
  var surveyItems = [{id: 0, name: 'mock surveyItems'}]
  var categories = [{id: 0, name: 'mock categories', surveyItems: surveyItems}]
  var benchmarks = [{id: 0, name: 'mock benchmarks'}]
  var getDefaultByIdMock = {id: 0, name: 'getDefaultByIdMock', surveyItems: surveyItems}
  var widgetDetail = {
    benchmarks: benchmarks,
    services: services
  }

  beforeEach(module('pxUnitPerfScentModule.controller'))
  beforeEach(inject(function ($controller) {
    controller = $controller,
    scope = spyObj('scope', ['$on', '$broadcast']),
    magnetSoiFooterService = {},
    pxUnitPerfScentService = {
      getDefaultById: spy(),
      getAll: spy(),
      resetSelection: spy(),
      pxUnitPerfScentWidgetObjectPrepared: {},
      getDefaultBreakdownTypeForServiceUnitPerf: spy()
    },
    $sessionStorage = {userProfile: {services: services, servicesDefaults: servicesDefaults}},
    breakoutService = { defaultBreakoutType: undefined, getBreakoutTypeLabelForId: spy() },
    serviceSelectionService = { serviceSelected: { id: undefined } }
  }))

  describe('Controller Setup', function () {
    beforeEach(function () {
      setController()
    })
    it('loadComponent => setDefaultData => loadStaticData => setDefaultServices', function () {
      expect(vm.services).toEqual(services)
      expect(vm.serviceSelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevServiceSelected).toEqual(vm.serviceSelected)
    })
    it('loadComponent => setDefaultData => loadStaticData => setDefaultBenchmarks', function () {
      expect(vm.benchmarks).toEqual(benchmarks)
      expect(vm.benchmarkSelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevBenchmarkSelected).toEqual(vm.benchmarkSelected)
    })
    it('loadComponent => setDefaultData => loadStaticData => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateType).toEqual(vm.dateTypeSelected)
    })
    it('should be register event magnet-units-selection-change', function () {
      expect(scope.$on).toHaveBeenCalledWith('magnet-units-selection-changed', anyFunction)
    })
    it('should be register event px-unit-perf-scent-reset', function () {
      expect(scope.$on).toHaveBeenCalledWith('px-unit-perf-scent-reset', anyFunction)
    })
  })
  describe('setDefaultData => getAll', function () {
    beforeEach(function () {
      setController()
    })
    it('setDefaultServices', function () {
      expect(vm.services).toEqual(services)
      expect(vm.serviceSelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevServiceSelected).toEqual(vm.serviceSelected)
    })
    it('setDefaultBenchmarks', function () {
      expect(vm.benchmarks).toEqual(benchmarks)
      expect(vm.benchmarkSelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevBenchmarkSelected).toEqual(vm.benchmarkSelected)
    })
    it('setDefaultCategories', function () {
      expect(vm.categories).toEqual(categories)
      expect(vm.categorySelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevCategorySelected).toEqual(vm.categorySelected)
    })
    it('setDefaultSurveyItems', function () {
      expect(vm.surveyItems).toEqual(surveyItems)
      expect(vm.surveyItemSelected).toEqual(getDefaultByIdMock)
      expect(pxUnitPerfScentService.prevSurveyItemSelected).toEqual(vm.surveyItemSelected)
    })
    it('updateAndSetDisableFields => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
    })
    it('updateAndSetDisableFields => setEnableButton(false)', function () {
      expect(magnetSoiFooterService.submit).toEqual(false)
      expect(magnetSoiFooterService.cancel).toEqual(false)
      expect(scope.$broadcast).toHaveBeenCalledWith('magnet-footer-service-changed', vm.npsWidgetTypeId)
    })
  })
  describe('vm.serviceChange', function () {
    const selected = {id: -1, name: 'mock selected'}
    beforeEach(function () {
      setController()
      vm.unitSelected = [{}]
      vm.breakoutType = 0
      vm.serviceChange(selected)
    })
    it('loadBenchmarks', function () {
      expect(vm.benchmarks).toEqual(benchmarks)
      expect(vm.benchmarkSelected).toEqual(getDefaultByIdMock)
    })
    it('loadCategoriesWithDefaultSurveyItem', function () {
      expect(vm.categories).toEqual(categories)
      expect(vm.categorySelected).toEqual(getDefaultByIdMock)
    })
    it('loadSurveyItems', function () {
      expect(vm.surveyItems).toEqual(surveyItems)
      expect(vm.surveyItemSelected).toEqual(getDefaultByIdMock)
    })
    it('updateAndVerifyButtons => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
    })
    it('notifyUnitPerformanceSectionChanged', function () {
      expect(scope.$broadcast).toHaveBeenCalledWith('px-unit-perf-service-selection-changed', selected, vm.breakoutType)
    })
  })
  describe('vm.serviceChange when is empty', function () {
    const selected = {}
    beforeEach(function () {
      setController(null)
      vm.unitSelected = [{}]
      vm.serviceChange(selected)
      vm.benchmarks = []
      vm.categories = []
    })
    it('the benchmarks should be loadFirstBenchmarksOrEmpty', function () {
      expect(vm.benchmarks).toEqual([])
    })
    it('the categories should be loadFirstCategoriesWithDefaultSurveyItemOrEmpty', function () {
      expect(vm.categories).toEqual([])
    })
  })

  describe('vm.benchmarkChange', function () {
    const selected = {id: -1, name: 'mock selected'}
    beforeEach(function () {
      setController()
      vm.unitSelected = []
      vm.benchmarkChange(selected)
    })
    it('the benchmarkSelected should be updated', function () {
      expect(vm.benchmarkSelected).toBe(selected)
    })
    it('updateAndVerifyButtons => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
    })
    it('updateAndSetDisableFields => setEnableButton(false, true)', function () {
      expect(magnetSoiFooterService.submit).toEqual(false)
      expect(magnetSoiFooterService.cancel).toEqual(true)
      expect(scope.$broadcast).toHaveBeenCalledWith('magnet-footer-service-changed', vm.npsWidgetTypeId)
    })
  })
  describe('vm.categoryChange', function () {
    const selected = {id: -1, name: 'mock selected', surveyItems: surveyItems}
    beforeEach(function () {
      setController()
      vm.unitSelected = [{}]
      vm.categoryChange(selected)
    })
    it('the categorySelected should be updated', function () {
      expect(vm.categorySelected).toBe(selected)
    })
    it('updateAndVerifyButtons => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
    })
    it('setDefaultSurveyItems', function () {
      expect(vm.surveyItems).toEqual(surveyItems)
      expect(vm.surveyItemSelected).toEqual(getDefaultByIdMock)
    })
    it('updateAndSetDisableFields => setEnableButton(true)', function () {
      expect(magnetSoiFooterService.submit).toEqual(true)
      expect(magnetSoiFooterService.cancel).toEqual(true)
      expect(scope.$broadcast).toHaveBeenCalledWith('magnet-footer-service-changed', vm.npsWidgetTypeId)
    })
  })
  describe('vm.categoryChange when is empty', function () {
    const selected = null
    beforeEach(function () {
      setController(null)
      vm.unitSelected = [{}]
      vm.categoryChange(selected)
    })
    it('the surveyItems should be loadFirstSurveyItemsOrEmptyFromCategory', function () {
      expect(vm.surveyItems).toEqual([])
    })
  })
  describe('vm.surveyItemChange', function () {
    const selected = {id: -1, name: 'mock selected'}
    beforeEach(function () {
      setController()
      vm.unitSelected = []
      vm.surveyItemChange(selected)
    })
    it('the benchmarkSelected should be updated', function () {
      expect(vm.surveyItemSelected).toBe(selected)
    })
    it('updateAndVerifyButtons => setFields', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId).toEqual(vm.npsWidgetTypeId)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(vm.benchmarkSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(vm.serviceSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(vm.categorySelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(vm.surveyItemSelected)
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(vm.unitSelected)
    })
    it('updateAndSetDisableFields => setEnableButton(false, true)', function () {
      expect(magnetSoiFooterService.submit).toEqual(false)
      expect(magnetSoiFooterService.cancel).toEqual(true)
      expect(scope.$broadcast).toHaveBeenCalledWith('magnet-footer-service-changed', vm.npsWidgetTypeId)
    })
  })
  function setController (getDefaultByIdMockValue) {
    pxUnitPerfScentService.getDefaultById.and.returnValue(getDefaultByIdMockValue || getDefaultByIdMock)
    pxUnitPerfScentService.getAll.and.returnValue([benchmarks, categories])

    var bindings = {
      widgetDetail: widgetDetail,
      npsWidgetTypeId: pxWidgetUnit
    }

    vm = controller('PxUnitPerfScentController', {
      '$scope': scope,
      'pxUnitPerfScentService': pxUnitPerfScentService,
      'magnetSoiFooterService': magnetSoiFooterService,
      '$sessionStorage': $sessionStorage,
      'breakoutService': breakoutService, 
      'serviceSelectionService': serviceSelectionService 
    }, bindings)
  }
})

