'use strict'

describe('chart.surveyItemComparison.component', function () {
  var target,
    surveyItemComparisonConfiguration,
    surveyItemComparisonService,
    chartDataApi,
    siteLabelService,
    mockBaseConfig,
    data
  var resource

  beforeEach(module('chart.surveyItemComparison.component'))

  beforeEach(inject(function ($componentController) {
    data = {
      response: {
        widgetDetail: {},
        result: [{}]
      }
    }

    mockBaseConfig = {}
    surveyItemComparisonService = jasmine.createSpyObj('surveyItemComparisonService', ['calculateEndState', 'widgetStateIsError', 'getWidgetStateError'])
    surveyItemComparisonConfiguration = jasmine.createSpyObj('surveyItemComparisonConfiguration',
      [
        'baseConfiguration',
        'configureChartOptions'
      ])
    chartDataApi = jasmine.createSpyObj('chartDataApi', ['getChartDataByWidgetId'])
    siteLabelService = jasmine.createSpyObj('siteLabelService', ['extractSiteLabel'])
    resource = createResourceFake(data)
    chartDataApi.getChartDataByWidgetId.and.returnValue(resource)
    surveyItemComparisonConfiguration.baseConfiguration.and.returnValue(mockBaseConfig)

    target = $componentController('chartSurveyItemComparison', {
      surveyItemComparisonConfiguration: surveyItemComparisonConfiguration,
      chartDataApi: chartDataApi,
      siteLabel: siteLabelService,
      surveyItemComparisonService: surveyItemComparisonService
    })

    target.$onInit()
  }))

  describe('constructor', function () {
    it('should set survey item comparison config', function () {
      expect(surveyItemComparisonConfiguration.baseConfiguration).toHaveBeenCalled()
      expect(target.surveyItemComparisonConfig).toBe(mockBaseConfig)
    })
  })

  describe('always', function () {
    var mockBaseSiteLabel = {}
    var mockConfigChartOpts = {}
    beforeEach(function () {
      siteLabelService.extractSiteLabel.and.returnValue(mockBaseSiteLabel)
      surveyItemComparisonConfiguration.configureChartOptions.and.returnValue(mockConfigChartOpts)
      target.$onInit()
    })

    it('should set siteLabel', function () {
      expect(siteLabelService.extractSiteLabel).toHaveBeenCalledWith(data.response.widgetDetail)
      expect(target.siteLabel).toBe(mockBaseSiteLabel)
    })

    it('should set loading to false', function () {
      expect(target.loading).toBe(false)
    })

    it('should set survey item comparison configure chart options', function () {
      expect(surveyItemComparisonConfiguration.configureChartOptions).toHaveBeenCalledWith(target, data.response.results, data.response.widgetDetail)
    })

    it('should set benchmark period when the data response is not null and benchmark data is valid', function () {
      data.response.results = [{
        benchmarkPeriod: '',
        benchmarkPeriodBegin: '01/01/2017',
        benchmarkPeriodEnd: '01/31/2017'
      }]
      target.$onInit()

      expect(target.benchmarkPeriod.benchmarkPeriodBegin === '01/01/2017').toBeTruthy()
    })

    it('should set benchmark period and set showBP to true when the data response is not null and benchmark data is valid', function () {
      data.response.results = [{
        benchmarkPeriod: '',
        benchmarkPeriodBegin: '01/01/2017',
        benchmarkPeriodEnd: '01/31/2017'
      }]
      target.$onInit()

      expect(target.benchmarkPeriod.benchmarkPeriodBegin === '01/01/2017').toBeTruthy()
      expect(target.benchmarkPeriod.showBP).toBe(true)
    })

    it('should set benchmark period and set showBP to false when the data response is not null and benchmark data is invalid', function () {
      data.response.results = [{
        benchmarkPeriod: '',
        benchmarkPeriodBegin: '01/01/2017',
        benchmarkPeriodEnd: ''
      }]
      target.$onInit()

      expect(target.benchmarkPeriod.benchmarkPeriodBegin === '01/01/2017').toBeTruthy()
      expect(target.benchmarkPeriod.showBP).toBe(false)
    })

    it('should set benchmark period to N/A when no benchmark results are available', function () {
      data.response.results = [null]
      target.$onInit()

      expect(target.benchmarkPeriod === 'N/A').toBeTruthy()
    })

    describe('verifyWidgetError(error) error from promise', function () {
      var error = {
        status: '',
        data: {
          response: {
            widgetDetail: {},
            result: []
          }
        }
      }

      describe('when the error is different requestTimeout(408)', function () {
        beforeEach(function () {
          var reason = { status: 400, data: data }
          resource = createResourceFake(null, reason)
          chartDataApi.getChartDataByWidgetId.and.returnValue(resource)
          surveyItemComparisonConfiguration.configureChartOptions = jasmine.createSpy()
          target.$onInit()
        })

        it('the target.requestTimeout should be false', function () {
          expect(target.requestTimeout).toBe(false)
        })

        it('surveyItemComparisonConfiguration.configureChartOptions should be not called', function () {
          expect(surveyItemComparisonConfiguration.configureChartOptions).not.toHaveBeenCalled()
        })
      })

      describe('when the error is requestTimeout(408)', function () {
        beforeEach(function () {
          var reason = { status: 408, data: data }
          resource = createResourceFake(null, reason)
          chartDataApi.getChartDataByWidgetId.and.returnValue(resource)
          surveyItemComparisonConfiguration.configureChartOptions = jasmine.createSpy()
          target.$onInit()
        })
        it('the target.requestTimeout should be false', function () {
          expect(target.requestTimeout).toBe(true)
        })
        it('surveyItemComparisonConfiguration.configureChartOptions should be called', function () {
          expect(surveyItemComparisonConfiguration.configureChartOptions).toHaveBeenCalledWith(target, error.data.response.results, error.data.response.widgetDetail)
        })
      })
    })
    describe('verifyWidgetEndState() finally from promise', function () {
      describe('when widget state there is error', function () {
        var errorMessage = 'there is a error on widget'
        beforeEach(function () {
          surveyItemComparisonService.widgetStateIsError.and.returnValue(true)
          surveyItemComparisonService.getWidgetStateError.and.returnValue(errorMessage)
          target.$onInit()
        })
        it('the calculateEndState should be called', function () {
          expect(surveyItemComparisonService.calculateEndState).toHaveBeenCalledWith(target)
        })
        it('the target.errorMessage should be equal errorMessage', function () {
          expect(target.errorMessage).toBe(errorMessage)
        })
      })
      describe('when widget state there is any error', function () {
        beforeEach(function () {
          surveyItemComparisonService.widgetStateIsError.and.returnValue(false)
        })
        it('the calculateEndState should be called', function () {
          expect(surveyItemComparisonService.calculateEndState).toHaveBeenCalledWith(target)
        })
        it('the target.errorMessage should not to be defined', function () {
          expect(target.errorMessage).not.toBeDefined()
        })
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
