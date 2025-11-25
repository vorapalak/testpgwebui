describe('chart.surveyItemTrend.component', function () {
  var ctrl
  var $componentController
  var $
  var _
  var $q
  var $scope
  var $interval
  var chartDataApi
  var surveyItemTrendService
  var $sessionStorage
  var $filter
  var metrics
  var surveyItemTrendConfiguration
  var siteLabel
  var chart
  var element
  var widgetState
  var widgetMessage

  beforeEach(module('chart.surveyItemTrend.component'))

  beforeEach(module(function ($provide) {
    $ = jasmine.createSpy()
    _ = jasmine.createSpyObj('_', ['map', 'find', 'each'])
    $q = jasmine.createSpyObj('$q', ['all', 'defer'])
    $scope = jasmine.createSpyObj('$scope', ['toggleQuestion'])
    $interval = jasmine.createSpy()
    chartDataApi = jasmine.createSpyObj('chartDataApi', ['getChartDataByWidgetId'])
    surveyItemTrendService = jasmine.createSpyObj('chartSurveyTrendItemService', ['getSiTrendWidgetConfiguration', 'getSurveyItemConfiguration', 'showHideQuestionInChart', 'calculateEndState'])
    $sessionStorage = {}
    $filter = jasmine.createSpy()
    metrics = jasmine.createSpyObj('metrics', ['_'])
    surveyItemTrendConfiguration = jasmine.createSpy()
    siteLabel = jasmine.createSpyObj('siteLabel', ['extractSiteLabel'])
    element = jasmine.createSpyObj('element', ['highcharts'])
    widgetState = jasmine.createSpyObj('widgetState', ['isError'])
    widgetMessage = jasmine.createSpyObj('widgetMessage', ['get'])
  }))

  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('constructor', function () {
    beforeEach(function () {
      _.find.and.returnValue({})
      $q.defer.and.returnValue(jasmine.createSpyObj('deferred', ['notify', 'resolve', 'reject']))
      $q.all.and.returnValue(jasmine.createSpyObj('promise', ['then']))
      element = jasmine.createSpyObj('element', ['hasClass', 'removeClass', 'addClass', 'show', 'highcharts'])
      element.removeClass.and.returnValue(element)
      element.highcharts.and.returnValue(chart)
      $.and.returnValue(element)
    })

    describe('processChartData ()', function () {
      var promise
      var data = { response: { widgetDetail: {}, results: {} } }
      var siteLabelValue = {}

      beforeEach(function () {
        promise = jasmine.createSpyObj('promise', ['then'])
        promise.then.and.callFake(function (cb) {
          cb(data)
        })
        chartDataApi.getChartDataByWidgetId.and.returnValue({ $promise: promise })
        siteLabel.extractSiteLabel.and.returnValue(siteLabelValue)
        ctrl = controller()
        ctrl.$onInit()
        ctrl.processChartData()
      })

      it('should set siteLabel', function () {
        expect(ctrl).not.toBeNull()

        expect(siteLabel.extractSiteLabel).toHaveBeenCalledWith(data.response.widgetDetail)
        expect(ctrl.siteLabel).toBe(siteLabelValue)
      })

      it('should configure chart', function () {
        expect(surveyItemTrendConfiguration).toHaveBeenCalledWith(ctrl, data.response.results,
          data.response.widgetDetail)
      })
    })

    describe('toggleQuestion ()', function () {
      var chartElement, question

      beforeEach(function () {
        chartElement = {}
        question = {}

        element.highcharts.and.returnValue(chartElement)
        $.and.returnValue(element)

        ctrl = controller()
        ctrl.$onInit()

        $scope.toggleQuestion(question)
      })

      it('should call service properly', function () {
        expect($).toHaveBeenCalledWith('#chart' + ctrl.widgetId)
        expect(element.highcharts).toHaveBeenCalled()
        expect(surveyItemTrendService.showHideQuestionInChart).toHaveBeenCalledWith(chartElement, question)
      })
    })

    describe('when widget data request completes', function () {
      var endState = { state: {}, data: {} }

      beforeEach(function () {
        surveyItemTrendService.calculateEndState.and.returnValue(endState)
        ctrl = controller()
      })

      describe('and is an error state', function () {
        var errorMessage = {}

        beforeEach(function () {
          widgetState.isError.and.returnValue(true)
          widgetMessage.get.and.returnValue(errorMessage)
          ctrl.checkForErrors()
        })

        it('should set error message based on state', function () {
          expect(surveyItemTrendService.calculateEndState).toHaveBeenCalledWith(ctrl)
          expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
          expect(widgetMessage.get).toHaveBeenCalledWith(endState.state, endState.data)
          expect(ctrl.errorMessage).toBe(errorMessage)
        })
      })

      describe('and is NOT an error state', function () {
        beforeEach(function () {
          widgetState.isError.and.returnValue(false)
          ctrl.checkForErrors()
        })

        it('should NOT set error message', function () {
          expect(surveyItemTrendService.calculateEndState).toHaveBeenCalledWith(ctrl)
          expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
          expect(ctrl.errorMessage).toBe(null)
        })
      })
    })
  })

  function controller () {
    return $componentController('chartSurveyItemTrend', {
      jQuery: $,
      _: _,
      $q: $q,
      $scope: $scope,
      $interval: $interval,
      chartDataApi: chartDataApi,
      surveyItemTrendService: surveyItemTrendService,
      $sessionStorage: $sessionStorage,
      $filter: $filter,
      metrics: metrics,
      surveyItemTrendConfiguration: surveyItemTrendConfiguration,
      siteLabel: siteLabel,
      widgetState: widgetState,
      widgetMessage: widgetMessage
    })
  }
})
