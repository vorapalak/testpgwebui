'use strict'

describe('chart.surveyItemComparison.configuration', function () {
  var target, jQuery, highcharts, service

  var timeFrameUtility

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj
  var fieldPeerGroupService = spyObj('fieldPeerGroupService', [
    'getPeerGroupNFromData',
    'getPeerGroupDataFromResults',
    'peerGroupNlessThanValueCompared'
  ])
  var peergroup = spyObj('peergroup', ['getPeerGroupFromResults'])

  beforeEach(module('chart.surveyItemComparison.configuration', function ($provide) {
    jQuery = spy()
    highcharts = {
      seriesTypes: { bar: { prototype: { pointAttrToOptions: { dashstyle: '' } } } },
      getOptions: spy(),
      Chart: spy()
    }
    timeFrameUtility = jasmine.createSpyObj('timeFrameUtility', ['getLabel'])
    service = spyObj('service', ['getTooltip', 'getDecimalPlaces', 'getTitleOffset', 'getLabelFormat'])
    $provide.value('jQuery', jQuery)
    $provide.value('highcharts', highcharts)
    $provide.value('surveyItemComparisonService', service)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('peergroup', peergroup)
    $provide.value('timeFrameUtility', timeFrameUtility)
  }))

  beforeEach(inject(function (surveyItemComparisonConfiguration) {
    target = surveyItemComparisonConfiguration
  }))

  describe('baseConfiguration ()', function () {
    describe('tooltip.formatter', function () {
      var formatter, result

      var data = {
        point: {
          metric: {},
          name: 'Name',
          y: 'Y',
          nVal: 'nVal',
          peerGroupN: 'N',
          showPeerGroupN: false
        }
      }

      var tooltip = {}

      beforeEach(function () {
        service.getTooltip.and.returnValue(tooltip)
        formatter = target.baseConfiguration().options.tooltip.formatter
        result = formatter.call(data)
      })

      it('should get tooltip from service', function () {
        expect(service.getTooltip).toHaveBeenCalledWith(
          jasmine.objectContaining({ name: data.point.metric }),
          data.point.name,
          data.point.y,
          data.point.nVal,
          data.point.peerGroupN,
          data.point.showPeerGroupN
        )
        expect(result).toBe(tooltip)
      })
    })
  })
  describe('configureChartOptions()', function () {
    var widgetDetailMock = {
      metrics: [{ name: 'TopBoxScoreAndRank' }],
      widgetTypeTimeframe: { name: 'CustomDateRange' },
      services: [{}]
    }
    var chartDataResultsMock = [{
      score: 100,
      rank: null,
      reportName: 'Section'
    },
    {
      score: null,
      rank: null,
      reportName: 'Section'
    },
    {
      score: null,
      rank: null,
      reportName: 'Domain'
    }]
    var chartMock = {
      options: {
        chart: {},
        colors: [{}],
        series: [{}],
        tooltip: {},
        xAxis: [{ labels: { enabled: true } }],
        yAxis: [{ title: {}, labels: {} }]
      },
      yAxis: [{
        update: spy()
      }]
    }

    var results = {}
    var vm = { timeframe: null }

    describe('verify values to show correct peergroup logic', function () {
      beforeEach(function () {
        jQuery.and.returnValue({ highcharts: spy() })
        jQuery('#chart' + target.widgetId).highcharts.and.returnValue(chartMock)
        peergroup.getPeerGroupFromResults.and.returnValue(results)

        target.configureChartOptions(vm, chartDataResultsMock, widgetDetailMock)
      })
      it('getPeerGroupFromResults should be called', function () {
        expect(peergroup.getPeerGroupFromResults).toHaveBeenCalledWith(chartDataResultsMock)
        expect(vm.resultData).toBe(results)
      })

      it('getPeerGroupNFromData should be called', function () {
        expect(fieldPeerGroupService.getPeerGroupNFromData).toHaveBeenCalled()
      })
      it('should call peerGroupNlessThanValueCompared', function () {
        fieldPeerGroupService.peerGroupNlessThanValueCompared.and.returnValue(true)
        expect(fieldPeerGroupService.peerGroupNlessThanValueCompared).toHaveBeenCalled()
      })
    })

    describe('should set timeframe label correctly', function () {
      beforeEach(function () {
        jQuery.and.returnValue({ highcharts: spy() })
        jQuery('#chart' + target.widgetId).highcharts.and.returnValue(chartMock)
        peergroup.getPeerGroupFromResults.and.returnValue(results)
      })

      it('should set isCustomDate to true for custom date range', function () {
        target.configureChartOptions(vm, chartDataResultsMock, widgetDetailMock)

        expect(timeFrameUtility.getLabel).toHaveBeenCalledWith(widgetDetailMock.widgetTypeTimeframe, widgetDetailMock.dateFrom, widgetDetailMock.dateTo)
        expect(vm.isCustomDate).toBe(true)
      })
    })

    describe('should enable or disable x axis labels ', function () {
      beforeEach(function () {
        jQuery.and.returnValue({ highcharts: spy() })
        jQuery('#chart' + target.widgetId).highcharts.and.returnValue(chartMock)
        peergroup.getPeerGroupFromResults.and.returnValue(results)
      })

      it('should enable x axis labels when there are less than 4 results to display', function () {
        target.configureChartOptions(vm, chartDataResultsMock, widgetDetailMock)

        expect(chartMock.options.xAxis[0].labels.enabled).toBe(true)
      })
    })
  })
})
