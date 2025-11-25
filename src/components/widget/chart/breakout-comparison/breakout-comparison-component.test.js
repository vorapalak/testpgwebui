describe('chart.breakoutComparison.component', function () {
  var vm
  var $scope
  var breakoutComparisonService
  var chartDataApi
  var siteLabel
  var result
  var breakoutComparisonConfig
  var breakoutComparisonConfiguration
  var widgetState
  var widgetMessage
  var endState

  beforeEach(module('chart.breakoutComparison.component'))

  beforeEach(inject(function ($rootScope, $componentController) {
    result = {
      response: {
        results: [],
        widgetDetail: {
        }
      }
    }
    breakoutComparisonConfig = {}
    breakoutComparisonConfiguration = jasmine.createSpyObj('breakoutComparisonConfiguration', [
      'baseConfiguration',
      'configureChartOptions'
    ])
    breakoutComparisonService = jasmine.createSpyObj('breakoutComparisonService', ['getBenchmarkPeriod', 'calculateEndState'])
    breakoutComparisonConfiguration.baseConfiguration.and.returnValue(breakoutComparisonConfig)
    chartDataApi = jasmine.createSpyObj('chartDataApi', ['getChartDataByWidgetId'])

    chartDataApi.getChartDataByWidgetId.and.returnValue(createResourceFake(result))

    siteLabel = jasmine.createSpyObj('siteLabelService', ['extractSiteLabel'])
    widgetState = jasmine.createSpyObj('widgetState', ['isError'])
    widgetMessage = jasmine.createSpyObj('widgetMessage', ['get'])

    $scope = $rootScope.$new()

    vm = $componentController('chartBreakoutComparison', {
      $scope: $scope,
      breakoutComparisonService: breakoutComparisonService,
      breakoutComparisonConfiguration: breakoutComparisonConfiguration,
      chartDataApi: chartDataApi,
      siteLabel: siteLabel,
      widgetState: widgetState,
      widgetMessage: widgetMessage
    })
  }))

  describe('always', function () {
    endState = { state: {}, data: {} }

    beforeEach(function () {
      breakoutComparisonService.calculateEndState.and.returnValue(endState)
      vm.$onInit()
    })

    it('should set $scope.breakoutComparisonConfig with the default configuration', function () {
      expect($scope.breakoutComparisonConfig).toBe(breakoutComparisonConfig)
    })
  })

  describe('when widget data retrieved succesfully', function () {
    endState = { state: {}, data: {} }
    var expectedSiteLabel = {}
    var expectedBenchmarkPeriod = {}

    beforeEach(function () {
      breakoutComparisonService.calculateEndState.and.returnValue(endState)
      siteLabel.extractSiteLabel.and.returnValue(expectedSiteLabel)
      breakoutComparisonService.getBenchmarkPeriod.and.returnValue(expectedBenchmarkPeriod)

      vm.$onInit()
    })

    it('should always set vm.siteLabel', function () {
      expect(vm.siteLabel).toBe(expectedSiteLabel)
    })

    it('should configure chart options', function () {
      expect(breakoutComparisonConfiguration.configureChartOptions).toHaveBeenCalledWith(vm, result.response.results, result.response.widgetDetail)
    })

    describe('when has data.response.results', function () {
      it('should set vm.benchmarkPeriod', function () {
        expect(breakoutComparisonService.getBenchmarkPeriod).toHaveBeenCalled()
        expect(vm.benchmarkPeriod).toBe(expectedBenchmarkPeriod)
      })
    })
  })

  describe('when widget data request completes', function () {
    endState = { state: {}, data: {} }

    beforeEach(function () {
      breakoutComparisonService.calculateEndState.and.returnValue(endState)
    })

    describe('and is an error state', function () {
      var errorMessage = {}

      beforeEach(function () {
        widgetState.isError.and.returnValue(true)
        widgetMessage.get.and.returnValue(errorMessage)

        vm.$onInit()
      })

      it('should set error message based on state', function () {
        expect(breakoutComparisonService.calculateEndState).toHaveBeenCalledWith(vm)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(widgetMessage.get).toHaveBeenCalledWith(endState.state, endState.data)
        expect(vm.errorMessage).toBe(errorMessage)
      })
    })

    describe('and is NOT an error state', function () {
      beforeEach(function () {
        widgetState.isError.and.returnValue(false)

        vm.$onInit()
      })

      it('should NOT set error message', function () {
        expect(breakoutComparisonService.calculateEndState).toHaveBeenCalledWith(vm)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(vm.errorMessage).toBe(null)
      })
    })
  })

  describe('when the chart data api throws', function () {
    endState = { state: {}, data: {} }

    beforeEach(function () {
      breakoutComparisonService.calculateEndState.and.returnValue(endState)
    })

    describe('when a timeout failure occurs', function () {
      it('should configure the chart', function () {
        var reason = {
          status: 408,
          data: {
            response: {
              results: null,
              widgetDetail: null
            }
          }
        }
        chartDataApi.getChartDataByWidgetId.and.returnValue(createResourceFake(null, reason))
        vm.$onInit()

        expect(vm.requestTimeout).toBe(true)
        expect(breakoutComparisonConfiguration.configureChartOptions).toHaveBeenCalledWith(vm, reason.data.response.results, reason.data.response.widgetDetail)
      })
    })

    describe('when a non-timeout failure occurs', function () {
      it('should not configure the chart', function () {
        var reason = {
          status: null,
          data: {
            response: {
              results: null,
              widgetDetail: null
            }
          }
        }
        chartDataApi.getChartDataByWidgetId.and.returnValue(createResourceFake(null, reason))
        vm.$onInit()

        expect(breakoutComparisonConfiguration.configureChartOptions).not.toHaveBeenCalled()
      })
    })
  })

  function createResourceFake (result, reason) {
    resource = {}

    var then = function (successCallback, errorCallback) {
      if (result && successCallback) successCallback(result)
      if (reason && errorCallback) errorCallback(reason)

      return resource
    }

    resource.$promise = jasmine.createSpyObj('$promise', ['then'])
    resource.$promise.then.and.callFake(then)

    resource.finally = jasmine.createSpy()
    resource.finally.and.callFake(function (callback) { if (callback) callback() })

    return resource
  }
})
