describe('FieldMetricController', function () {
  var target,
    metricProperty,
    mockMetricApi,
    mockFieldSurveyItemService,
    mockSurveyItemTypeIds,
    mockMetricApiGetReturn,
    mockMetrics,
    getMetricCallback

  beforeEach(module(function ($provide) {
    var mockIvhTreeviewOptions = {
      $get: function () {},
      set: function () {}
    }
    $provide.provider('ivhTreeviewOptions', mockIvhTreeviewOptions)
  }))

  beforeEach(module('fieldMetricModule.controller'))
  beforeEach(inject(function ($controller) {
    mockMetrics = { response: [] }
    mockFieldSurveyItemService = jasmine.createSpyObj('surveyItemProperty', ['getSurveyItemTypeIds'])
    mockMetricApi = jasmine.createSpyObj('metricApi', ['get'])
    mockMetricApiGetReturn = {
      $promise: jasmine.createSpyObj('$promise', ['then'])
    }
    mockMetricApiGetReturn.$promise.then.and.callFake(function (callback) {
      getMetricCallback = callback.bind(this, mockMetrics)
    })
    mockMetricApi.get.and.returnValue(mockMetricApiGetReturn)
    mockSurveyItemTypeIds = {}
    mockFieldSurveyItemService.getSurveyItemTypeIds.and.returnValue(mockSurveyItemTypeIds)
    metricProperty = {
      getMetric: jasmine.createSpy(),
      getDefault: jasmine.createSpy()
    }
    target = $controller('FieldMetricController', {
      metricProperty: metricProperty,
      metricApi: mockMetricApi,
      surveyItemProperty: mockFieldSurveyItemService
    })
  }))

  describe('Constructor', function () {
    describe('always', function () {
      beforeEach(function () {
        getMetricCallback()
      })

      it('should retrieve metrics', function () {
        expect(mockMetricApi.get).toHaveBeenCalledWith(
          jasmine.objectContaining({'surveyItemTypeIds': mockSurveyItemTypeIds})
        )
      })

      it('should assign ajax response to metricProperty.metrics', function () {
        expect(metricProperty.metrics).toBe(mockMetrics.response)
      })

      it('should assign ajax response to self.metrics', function () {
        expect(target.metrics).toBe(mockMetrics.response)
      })

      it('should update metricProperty', function () {
        expect(metricProperty.metrics).toBe(target.metrics)
        expect(metricProperty.metric).toBe(target.metric)
      })
    })

    describe('when metricProperty.metricSelect is null', function () {
      var mockedMetrics = {}

      beforeEach(function () {
        metricProperty.metric = null
        metricProperty.getDefault.and.returnValue(mockedMetrics)
        getMetricCallback()
      })

      it('metric should be assigned to the default metric', function () {
        expect(metricProperty.getDefault).toHaveBeenCalled()
        expect(target.metric).toBe(mockedMetrics)
      })
    })

    describe('when metricProperty.metricSelect is not null', function () {
      var mockedMetrics = {}

      beforeEach(function () {
        metricProperty.metric = true
      })

      describe('when current selected metric exists in metrics', function () {
        beforeEach(function () {
          metricProperty.getMetric.and.returnValue(mockedMetrics)
          getMetricCallback()
        })

        it('metric should be assigned to the current selected metric', function () {
          expect(metricProperty.getMetric).toHaveBeenCalled()
          expect(target.metric).toBe(mockedMetrics)
        })
      })

      describe('when current selected metric no longer exists in metrics while editing widget', function () {
        beforeEach(function () {
          metricProperty.getMetric.and.returnValue(undefined)
          metricProperty.getDefault.and.returnValue(mockedMetrics)
          getMetricCallback()
        })

        it('metric should be assigned to the default metric', function () {
          expect(metricProperty.getMetric).toHaveBeenCalled()
          expect(metricProperty.getDefault).toHaveBeenCalled()
          expect(target.metric).toBe(mockedMetrics)
        })
      })
    })
  })
})
