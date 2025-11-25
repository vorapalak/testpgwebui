describe('UnitPerformancePxController', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy
  var scope,
    rootScope,
    chartNpsDataApi,
    unitPerformancePxService,
    filter,
    sessionStorage,
    unitPerformancePxConfiguration,
    controller,
    vm

  var chartConfig = {config: {}}

  beforeEach(module('chartUnitPerformancePxModule.controller'))
  beforeEach(inject(function ($controller, $rootScope) {
    rootScope = $rootScope
    scope = rootScope.$new()
    controller = $controller
    chartNpsDataApi = spyObj('chartNpsDataApi', [
      'getUnitPerformanceWidgetData'
    ])
    unitPerformancePxService = spyObj('unitPerformancePxService', [
      'getUnitPerformanceChartConfiguration',
      'getUnitCssPairs',
      'calculateEndState',
      'widgetStateIsError',
      'getWidgetStateError'
    ])
    unitPerformancePxConfiguration = spy()
  }))
  beforeEach(function () {
    startUp()
  })
  it('getUnitPerformanceChartConfiguration should be called', function () {
    expect(unitPerformancePxService.getUnitPerformanceChartConfiguration).toHaveBeenCalled()
    expect(scope.chartConfig).toBe(chartConfig)
  })

  describe('px-unit-perf-scent-widget-object-changed', function () {
    var pxUnitPerfScentWidgetObjectPrepared = {
      benchmark: {id: ''},
      surveyItem: {id: ''},
      service: {id: ''},
      units: {id: ''}
    }
    var data = {response: {}}
    var units = [{}]
    var finallyCallBack = spy()
    var sucessCallBack, errorCallBack
    beforeEach(function () {
      unitPerformancePxService.getUnitCssPairs.and.returnValue(units)
      chartNpsDataApi.getUnitPerformanceWidgetData.and.returnValue({
        $promise: {
          then: jasmine.createSpy().and.callFake(function (success, error) {
            sucessCallBack = success.bind(this, data)
            errorCallBack = error
            return {
              finally: function (verifyWidgetEndState) {
                finallyCallBack = verifyWidgetEndState
              }
            }
          })
        }
      })
      startUp()
      scope.$apply(function () {
        rootScope.$broadcast('px-unit-perf-scent-widget-object-changed', {pxUnitPerfScentWidgetObjectPrepared: pxUnitPerfScentWidgetObjectPrepared})
      })
    })
    it('vm.unitPerformanceResultAvailable should be false', function () {
      expect(vm.unitPerformanceResultAvailable).toBe(false)
    })
    it('getUnitPerformanceWidgetData should be called', function () {
      expect(chartNpsDataApi.getUnitPerformanceWidgetData).toHaveBeenCalled()
    })

    describe('verifyWidgetSuccess', function () {
      beforeEach(function () {
        sucessCallBack()
      })
      it('unitPerformanceResultAvailable should be true', function () {
        expect(vm.unitPerformanceResultAvailable).toBe(true)
      })
    })

    describe('verifyWidgetSuccess', function () {
      beforeEach(function () {
        errorCallBack()
      })
      it('chartLoading should be false', function () {
        expect(vm.chartLoading).toBe(false)
      })
    })

    describe('verifyWidgetEndState() finally from promise', function () {
      describe('when widget state there is error', function () {
        var errorMessage = 'there is a error on widget'
        beforeEach(function () {
          unitPerformancePxService.widgetStateIsError.and.returnValue(true)
          unitPerformancePxService.getWidgetStateError.and.returnValue(errorMessage)
          finallyCallBack()
        })
        it('the calculateEndState should be called', function () {
          expect(unitPerformancePxService.calculateEndState).toHaveBeenCalledWith(vm)
        })
        it('the target.errorMessage should be equal errorMessage', function () {
          expect(vm.errorMessage).toBe(errorMessage)
        })
      })

      describe('when widget state there is any error', function () {
        beforeEach(function () {
          unitPerformancePxService.widgetStateIsError.and.returnValue(false)
          finallyCallBack()
        })
        it('the calculateEndState should be called', function () {
          expect(unitPerformancePxService.calculateEndState).toHaveBeenCalledWith(vm)
        })
        it('the target.errorMessage should not to be defined', function () {
          expect(vm.errorMessage).not.toBeDefined()
        })
      })
    })
  })

  function startUp () {
    sessionStorage = {userProfile: {}}
    unitPerformancePxService.getUnitPerformanceChartConfiguration.and.returnValue(chartConfig)
    vm = controller('UnitPerformancePxController', {
      '$scope': scope,
      'chartNpsDataApi': chartNpsDataApi,
      'unitPerformancePxService': unitPerformancePxService,
      '$filter': filter,
      '$sessionStorage': sessionStorage,
      'unitPerformancePxConfiguration': unitPerformancePxConfiguration
    })
  }
})
