describe('Field Benchmark Controller', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy
  var controller, scope, ctrl
  var metricProperty = {metric: {}}
  var fieldBenchmarkService = {benchmarkList: null, benchmarkSelected: null, getDefaultBenchmark: spy()}
  var benchmarkApi = spyObj('benchmarkApi', ['get'])
  var serviceSiteProperty = { serviceSelected: { serviceId: '' }, getSelectedSites: spy() }
  var sessionStorage = { accountSelected: { clientId: '' } }
  var promise = spyObj('$promise', ['then'])
  beforeEach(module('fieldBenchmarkModule.controller'))
  beforeEach(inject(function (_$controller_, $rootScope) {
    controller = _$controller_
    scope = $rootScope.$new()
  }))

  describe('controller init', function () {
    var benchmark = {}
    beforeEach(function () {
      serviceSiteProperty.getSelectedSites.and.returnValue([{}])
      benchmarkApi.get.and.returnValue({$promise: promise})
      promise.then.and.callFake(function (success) {
        success({response: {}})
      })
      ctrl = getController()
    })
    it('metricProperty should be defined', function () {
      expect(ctrl.metricProperty).toBe(metricProperty)
    })
    describe('setBenchmark benchmarkList is not null', function () {
      beforeEach(function () {
        fieldBenchmarkService.benchmarkList = [benchmark]
        fieldBenchmarkService.benchmarkSelected = benchmark
        ctrl = getController()
      })
      it('benchmarkList and benchmarkSelected should the same as the service', function () {
        expect(ctrl.benchmarkList).toEqual([benchmark])
        expect(ctrl.benchmarkSelected).toBe(benchmark)
      })
    })
    describe('setBenchmark benchmarkList is null', function () {
      var defaulBenchmark = {
        benchmarkGroupId: 0,
        benchmarkBy: 'All Respondents'
      }
      beforeEach(function () {
        fieldBenchmarkService.benchmarkList = null
        fieldBenchmarkService.benchmarkSelected = null
        fieldBenchmarkService.getDefaultBenchmark.and.returnValue(defaulBenchmark)
        ctrl = getController()
      })
      it('benchmarkList and benchmarkSelected should the same as the service', function () {
        expect(ctrl.benchmarkList).toEqual([defaulBenchmark])
        expect(ctrl.benchmarkSelected).toBe(defaulBenchmark)
      })
    })
    describe('saveBenchmark', function () {
      var defaulBenchmark = {
        benchmarkGroupId: -999,
        benchmarkBy: 'Not Applicable'
      }
      beforeEach(function () {
        ctrl.benchmarkList = [defaulBenchmark]
        ctrl.benchmarkSelected = defaulBenchmark
        ctrl.saveBenchmark()
      })
      it('the benchmarkService values should be the same value as the controller', function () {
        expect(fieldBenchmarkService.benchmarkList).toEqual([defaulBenchmark])
        expect(fieldBenchmarkService.benchmarkSelected).toBe(defaulBenchmark)
      })
    })
    describe('metric values change (watcher)', function () {
      var defaulBenchmark = {
        benchmarkGroupId: 0,
        benchmarkBy: 'All Respondents'
      }
      beforeEach(function () {
        ctrl.metricProperty = {}
        fieldBenchmarkService.benchmarkList = null
        fieldBenchmarkService.benchmarkSelected = null
        fieldBenchmarkService.getDefaultBenchmark.and.returnValue(defaulBenchmark)
        scope.$digest()
      })
      it('benchmarkList and benchmarkSelected should the same as the service', function () {
        expect(ctrl.benchmarkList).toEqual([defaulBenchmark])
        expect(ctrl.benchmarkSelected).toBe(defaulBenchmark)
      })
    })
  })

  function getController () {
    return controller('fieldBenchmarkController', {
      fieldBenchmarkService: fieldBenchmarkService,
      $scope: scope,
      benchmarkApi: benchmarkApi,
      serviceSiteProperty: serviceSiteProperty,
      metricProperty: metricProperty,
      $sessionStorage: sessionStorage
    })
  }
})
