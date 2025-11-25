describe('chart.surveyItemTrend.configuration', function () {
  var target
  var _
  var $
  var metrics
  var surveyItemTrendService
  var $filter
  var titleCase
  var elem
  var chart
  var highcharts
  var fieldPeerGroupService
  var timeFrameUtility

  beforeEach(module('chart.surveyItemTrend.configuration'))

  beforeEach(module(function ($provide) {
    chart = jasmine.createSpyObj('chart', ['showLoading'])
    elem = jasmine.createSpyObj('element', ['highcharts'])
    $ = jasmine.createSpy()
    _ = jasmine.createSpyObj('_', ['groupBy', 'each', 'map'])
    titleCase = jasmine.createSpy()
    $filter = jasmine.createSpy('$filter')
    metrics = jasmine.createSpyObj('metrics', ['isScore', 'isRank'])
    highcharts = jasmine.createSpyObj('Highcharts', ['Chart'])
    fieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', ['getPeerGroupDataFromResults'])
    timeFrameUtility = jasmine.createSpyObj('timeFrameUtility', ['getLabel', 'getPeriods'])
    timeFrameUtility.getPeriods.and.returnValue([])

    surveyItemTrendService = jasmine.createSpyObj('service', [
      'hasSurveyDataAvailable',
      'getMetricFormat',
      'getAxisLabelOffset',
      'getMetricDecimalPlaces',
      'getPointFormat'
    ])

    elem.highcharts.and.returnValue(chart)
    $.and.returnValue(elem)
    $filter.and.returnValue(titleCase)

    $provide.value('_', _)
    $provide.value('jQuery', $)
    $provide.value('metrics', metrics)
    $provide.value('surveyItemTrendService', surveyItemTrendService)
    $provide.value('$filter', $filter)
    $provide.value('highcharts', highcharts)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('timeFrameUtility', timeFrameUtility)
  }))

  beforeEach(inject(function (surveyItemTrendConfiguration) {
    target = surveyItemTrendConfiguration
  }))

  describe('constructor', function () {
    var vm
    var titleCaseValue = {}
    var labelFormat = {}
    var titleOffset = {}
    var valueDecimals = {}
    var pointFormat = {}
    var results = [{}]
    var widgetDetail = {
      metrics: [{ name: {} }],
      services: [{}],
      widgetTypeTimeframe: {}
    }

    beforeEach(function () {
      titleCase.and.returnValue(titleCaseValue)
      surveyItemTrendService.getMetricFormat.and.returnValue(labelFormat)
      surveyItemTrendService.getAxisLabelOffset.and.returnValue(titleOffset)
      surveyItemTrendService.getMetricDecimalPlaces.and.returnValue(valueDecimals)
      surveyItemTrendService.getPointFormat.and.returnValue(pointFormat)

      chart.options = {
        xAxis: [{
          categories: []
        }],
        yAxis: [{
          title: {},
          labels: {},
          tooltip: {}
        }],
        tooltip: {}
      }

      vm = jasmine.createSpyObj('vm', [
        'setCustomLegendItemsNoChartData',
        'setCustomLegendItems'
      ])

      target(vm, results, widgetDetail)
    })

    it('should set yAxis title', function () {
      expect(titleCase).toHaveBeenCalledWith(widgetDetail.metrics[0].name)
      expect(highcharts.Chart).toHaveBeenCalledWith(
        selectValue('yAxis.0.title.text', titleCaseValue))
    })

    it('should set yAxis labels format', function () {
      expect(surveyItemTrendService.getMetricFormat).toHaveBeenCalledWith(widgetDetail.metrics[0])
      expect(highcharts.Chart).toHaveBeenCalledWith(
        selectValue('yAxis.0.labels.format', labelFormat))
    })

    it('should set yAxis title offset', function () {
      expect(surveyItemTrendService.getAxisLabelOffset).toHaveBeenCalledWith(titleCaseValue)
      expect(highcharts.Chart).toHaveBeenCalledWith(
        selectValue('yAxis.0.title.offset', titleOffset))
    })

    it('should set tooltip value decimal places', function () {
      expect(surveyItemTrendService.getMetricDecimalPlaces).toHaveBeenCalledWith(widgetDetail.metrics[0])
      expect(highcharts.Chart).toHaveBeenCalledWith(
        selectValue('tooltip.valueDecimals', valueDecimals))
    })

    it('should set tooltip point format', function () {
      expect(surveyItemTrendService.getPointFormat).toHaveBeenCalledWith(widgetDetail.metrics[0])
      expect(highcharts.Chart).toHaveBeenCalledWith(
        selectValue('tooltip.pointFormat', pointFormat))
    })

    describe('getPeerGroupDataFromResults should be called', function () {
      var dataResult = {}

      beforeEach(function () {
        fieldPeerGroupService.getPeerGroupDataFromResults.and.returnValue(dataResult)
        metrics.isRank.and.returnValue(true)
        surveyItemTrendService.hasSurveyDataAvailable.and.returnValue(false)

        target(vm, results, widgetDetail)
      })

      it('when score is rank and no data available', function () {
        expect(fieldPeerGroupService.getPeerGroupDataFromResults).toHaveBeenCalledWith(results)
        expect(vm.resultData).toBe(dataResult)
      })
    })

    describe('getPeerGroupDataFromResults should not be called', function () {
      var dataResult = {}

      beforeEach(function () {
        fieldPeerGroupService.getPeerGroupDataFromResults.and.returnValue(dataResult)
        metrics.isRank.and.returnValue(true)
        surveyItemTrendService.hasSurveyDataAvailable.and.returnValue(true)

        target(vm, results, widgetDetail)
      })

      it('when score is rank and data available', function () {
        expect(fieldPeerGroupService.getPeerGroupDataFromResults).not.toHaveBeenCalledWith(results)
        expect(vm.resultData).toBe(null)
      })
    })

    describe('getPeerGroupDataFromResults should not be called', function () {
      var dataResult = {}

      beforeEach(function () {
        fieldPeerGroupService.getPeerGroupDataFromResults.and.returnValue(dataResult)
        metrics.isRank.and.returnValue(false)
        surveyItemTrendService.hasSurveyDataAvailable.and.returnValue(true)

        target(vm, results, widgetDetail)
      })

      it('when score is not rank and data available', function () {
        expect(fieldPeerGroupService.getPeerGroupDataFromResults).not.toHaveBeenCalledWith(results)
        expect(vm.resultData).toBe(null)
      })
    })

    describe('getPeerGroupDataFromResults should not be called', function () {
      var dataResult = {}

      beforeEach(function () {
        fieldPeerGroupService.getPeerGroupDataFromResults.and.returnValue(dataResult)
        metrics.isRank.and.returnValue(false)
        surveyItemTrendService.hasSurveyDataAvailable.and.returnValue(false)

        target(vm, results, widgetDetail)
      })

      it('when score is not rank and no data available', function () {
        expect(fieldPeerGroupService.getPeerGroupDataFromResults).not.toHaveBeenCalledWith(results)
        expect(vm.resultData).toBe(null)
      })
    })
  })

  function selectValue (selector, value) {
    return selector.split('.').reduceRight(function (val, key) {
      var obj = {}
      obj[key] = val
      return jasmine.objectContaining(obj)
    }, value)
  }
})
