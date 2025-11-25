describe('chart.breakoutComparison.configuration', function () {
  var target
  var jQuery
  var highcharts
  var breakoutComparisonService
  var fieldPeerGroupService
  var timeFrameUtility
  var _
  var widgetDetailMock
  var chartDataResultsMock
  var chartMock
  var metrics

  beforeEach(module('chart.breakoutComparison.configuration', function ($provide) {
    widgetDetailMock = {
      metrics: [{ name: 'TopBoxRank' }],
      widgetTypeTimeframe: {},
      services: [{}]
    }
    chartDataResultsMock = [{ score: 100, rank: null }]
    chartMock = {
      options: {
        chart: {},
        colors: [{}],
        series: [{}],
        tooltip: {},
        yAxis: [{ title: {}, labels: {} }]
      },
      yAxis: [{
        update: jasmine.createSpy()
      }],
      reflow: function () { }
    }
    jQuery = function () {
      return {
        highcharts: function () {
          return chartMock
        }
      }
    }
    metrics = jasmine.createSpyObj('metrics', ['isRank'])
    highcharts = jasmine.createSpyObj('highcharts', ['getOptions'])
    highcharts.seriesTypes = { bar: { prototype: { pointAttrToOptions: { dashstyle: '' } } } }
    highcharts.Chart = jasmine.createSpy()
    breakoutComparisonService = jasmine.createSpyObj('breakoutComparisonService', [
      'getTooltip',
      'getSurveyItemType',
      'getMetricDataPoint',
      'configureChartOptions'
    ])
    timeFrameUtility = jasmine.createSpyObj('timeFrameUtility', ['getLabel'])
    _ = jasmine.createSpyObj('_', ['max', 'sortBy'])
    _.max.and.returnValue(chartDataResultsMock)
    _.sortBy.and.returnValue(chartDataResultsMock)
    fieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', [
      'getPeerGroupNFromData',
      'getPeerGroupNOrEmptyMessage',
      'getPeerGroupDataFromResults'
    ])
    $provide.value('jQuery', jQuery)
    $provide.value('highcharts', highcharts)
    $provide.value('breakoutComparisonService', breakoutComparisonService)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('metrics', metrics)
    $provide.value('timeFrameUtility', timeFrameUtility)
    $provide.value('_', _)
  }))

  beforeEach(inject(function (breakoutComparisonConfiguration) {
    target = breakoutComparisonConfiguration
  }))

  describe('baseConfiguration ()', function () {
    describe('tooltip.formatter', function () {
      var formatter, result

      var data = {
        point: {
          'y': 40.0,
          'metric': { name: 'TopBoxScore' },
          'siteName': 'Jasmine Site',
          'unitName': 'Jasmine Unit',
          'nVal': 10,
          'noData': false
        }
      }

      var tooltip = {}

      beforeEach(function () {
        breakoutComparisonService.getTooltip.and.returnValue(tooltip)
        formatter = target.baseConfiguration().options.tooltip.formatter
        result = formatter.call(data)
      })

      it('should get tooltip from breakoutComparisonService', function () {
        expect(breakoutComparisonService.getTooltip).toHaveBeenCalledWith(data.point)
        expect(result).toBe(tooltip)
      })
    })
  })

  describe('configureChartOptions()', function () {
    describe('verify values to show correct peergroup logic', function () {
      var vm = {
        widgetId: 1
      }

      var results = {}
      var noDataMessage = 'No Data'

      beforeEach(function () {
        breakoutComparisonService.getMetricDataPoint.and.returnValue(null)
        fieldPeerGroupService.getPeerGroupDataFromResults.and.returnValue(results)
        fieldPeerGroupService.getPeerGroupNOrEmptyMessage.and.returnValue(noDataMessage)
        metrics.isRank.and.returnValue(true)
        target.configureChartOptions(vm, chartDataResultsMock, widgetDetailMock)
      })

      it('getPeerGroupNFromData should be called', function () {
        expect(fieldPeerGroupService.getPeerGroupNFromData).toHaveBeenCalled()
      })

      it('getPeerGroupDataFromResults should be called', function () {
        expect(fieldPeerGroupService.getPeerGroupDataFromResults).toHaveBeenCalledWith(chartDataResultsMock)
        expect(vm.resultData).toBe(results)
      })
    })
  })
})
