describe('unitPerformancePxConfiguration', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy
  var target,
    unitPerformancePxService,
    interval,
    highcharts,
    jQuery
  var chartMock = {
    options: {
      series: [{}],
      subtitle: [{}],
      title: [{}],
      yAxis: [{title: {}}],
      xAxis: [{categories: {}}]
    }
  }
  var pxUnitPerfScentService = { pxUnitPerfScentWidgetObjectPrepared: { dateTypeLabel: 'Received Date' } }

  beforeEach(module('chartUnitPerformancePxModule.configuration'))
  beforeEach(module(function ($provide) {

    unitPerformancePxService = spyObj('unitPerformancePxService', [
      'getUnitSeriesData',
      'getPeerGroupSeriesData',
      'getUnitNameById',
      'setChartHeading'
    ])
    interval = spy()
    highcharts = spyObj('highcharts', ['Chart'])
    jQuery = spy()

    $provide.value('unitPerformancePxService', unitPerformancePxService)
    $provide.value('pxUnitPerfScentService', pxUnitPerfScentService)
    $provide.value('$interval', interval)
    $provide.value('highcharts', highcharts)
    $provide.value('jQuery', jQuery)
  }))
  beforeEach(inject(function (unitPerformancePxConfiguration) {
    target = unitPerformancePxConfiguration
  }))
  describe('unitPerformancePxConfiguration init setup', function () {

    var peerGroupScoreMock = [
      {
        peerGroupScore: {type: ''},
        quarter: {label: ''}
      }
    ]
    var mockUnitPerformanceResult = {
      unitSet: '',
      isSites: '',
      peerGroupSet: peerGroupScoreMock
    }
    var mockunitPerformancePxConfig = {}
    var mockVm = {widgetId: ''}
    var highchartSpy = spy()

    beforeEach(function () {
      jQuery.and.returnValue({highcharts: highchartSpy, addClass: spy()})
      highchartSpy.and.returnValue(chartMock)
      unitPerformancePxService.getUnitSeriesData.and.returnValue([{}])
      unitPerformancePxService.getUnitNameById.and.returnValue('')
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel
      target(mockUnitPerformanceResult, mockunitPerformancePxConfig, mockVm)
    })
    it('should define highcharts', function () {
      
      expect(jQuery).toHaveBeenCalledWith('#chart' + mockVm.widgetId)
      expect(highchartSpy).toHaveBeenCalled()
      
    })
    it('should call getUnitSeriesData', function () {
      expect(unitPerformancePxService.getUnitSeriesData).toHaveBeenCalledWith('', '')
    })
    it('should call getUnitNameById', function () {
      expect(unitPerformancePxService.getUnitNameById).toHaveBeenCalled()
    })
    it('should set the chart Heading', function () {
      expect(unitPerformancePxService.setChartHeading).toHaveBeenCalled()
    })
    it('should create a new chart', function () {
      expect(highcharts.Chart).toHaveBeenCalledWith(chartMock.options)
    })
    it('should match dateTypeLabel', function () {
      expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel).toEqual('Received Date')
    })
  })
})
