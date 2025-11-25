'use strict'

describe('chart.scorecardTile.configuration', function () {
  var scorecardTileConfiguration
  var metrics
  var scorecardTileService
  var highcharts
  var $
  var moment
  var timeFrameUtility
  var _

  var element
  var chart

  beforeEach(module('chart.scorecardTile.configuration', function ($provide) {
    metrics = jasmine.createSpyObj('metrics', ['isRank', 'isScore'])
    scorecardTileService = jasmine.createSpyObj('scorecardTileService', ['mapSurveyItemTypeIdToName', 'setRank', 'setScore'])

    highcharts = jasmine.createSpyObj('highcharts', ['Chart'])

    chart = {
      options: {
        chart: {},
        colors: [{}],
        series: [{}],
        tooltip: {},
        xAxis: [{ labels: { enabled: true } }],
        yAxis: [{ title: {}, labels: {} }]
      }
    }

    element = jasmine.createSpyObj('', ['highcharts'])
    element.highcharts.and.returnValue(chart)
    $ = jasmine.createSpy()
    $.and.returnValue(element)
    timeFrameUtility = jasmine.createSpyObj('timeFrameUtility', ['getLabel'])
    _ = jasmine.createSpyObj('_', ['each'])

    $provide.value('metrics', metrics)
    $provide.value('scorecardTileService', scorecardTileService)
    $provide.value('highcharts', highcharts)
    $provide.value('jQuery', $)
    $provide.value('moment', moment)
    $provide.value('timeFrameUtility', timeFrameUtility)
    $provide.value('_', _)
  }))

  beforeEach(inject(function ($window, _scorecardTileConfiguration_) {
    moment = $window.moment
    scorecardTileConfiguration = _scorecardTileConfiguration_
  }))

  it('should not be null', function () {
    expect(scorecardTileConfiguration).not.toBeNull()
  })

  describe('when configureChart is called', function () {
    it('should set the time frame label', function () {
      var vm = {}
      var data = []
      var widgetDetail = {
        metrics: [{}],
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00',
        services: [{}],
        surveyItems: [{}]
      }
      scorecardTileConfiguration.configureChart(vm, data, widgetDetail)

      expect(timeFrameUtility.getLabel).toHaveBeenCalledWith(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)
    })

    it('should set the currentData correctly for custom dates', function () {
      var vm = {}
      var data = [{ fusionServiceName: 'Test' }]
      var widgetDetail = {
        metrics: [{}],
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00',
        services: [{}],
        surveyItems: [{}]
      }
      scorecardTileConfiguration.configureChart(vm, data, widgetDetail)

      expect(vm.serviceName).toBe(data[0].fusionServiceName)
    })

    it('should call setRank for rank metrics when current data exists', function () {
      var vm = {}
      var data = [{ fusionServiceName: 'Test' }]
      var prevData = []
      var widgetDetail = {
        metrics: [{}],
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00',
        services: [{}],
        surveyItems: [{}]
      }
      metrics.isRank.and.returnValue(true)
      scorecardTileConfiguration.configureChart(vm, data, widgetDetail)

      expect(scorecardTileService.setRank).toHaveBeenCalledWith(vm, data[0], prevData)
    })

    it('should call setScore for score metrics when current data exists', function () {
      var vm = {}
      var data = [{ fusionServiceName: 'Test' }]
      var prevData = []
      var widgetDetail = {
        metrics: [{}],
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00',
        services: [{}],
        surveyItems: [{}]
      }
      metrics.isScore.and.returnValue(true)
      scorecardTileConfiguration.configureChart(vm, data, widgetDetail)

      expect(scorecardTileService.setScore).toHaveBeenCalledWith(vm, data[0], prevData)
    })
  })
})
