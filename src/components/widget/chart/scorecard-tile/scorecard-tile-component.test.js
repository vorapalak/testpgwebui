'use strict'

describe('chart.scorecardTile.component', function () {
  var vm
  var $interval
  var scorecardTileService
  var chartDataApi
  var siteLabelService
  var $
  var moment
  var scorecardTileConfiguration
  var data
  var siteLabel
  var fieldPeerGroupService
  var widgetState
  var widgetMessage
  var endState
  var element
  var chart
  var resource

  beforeEach(module('chart.scorecardTile.component'))

  describe('when calculating percentage', function () {
    var percentage

    beforeEach(inject(function ($filter) {
      percentage = $filter('percentage')
    }))

    it('should return the correct value', function () {
      var input = 0.95
      var decimals = 2

      var result = percentage(input, decimals)
      expect(result).toEqual('95.00')
    })
  })

  beforeEach(inject(function ($componentController, _widgetState_) {
    siteLabel = {}

    $interval = jasmine.createSpy()
    $interval.and.callFake(function (arg) { arg() })
    chart = jasmine.createSpyObj('chart', ['reflow'])
    element = jasmine.createSpyObj('element', ['highcharts'])
    element.highcharts.and.returnValue(chart)
    $ = jasmine.createSpy()
    $.and.returnValue(element)

    scorecardTileService = jasmine.createSpyObj('scorecardTileService', ['getBenchmarkPeriod', 'calculateEndState'])
    chartDataApi = jasmine.createSpyObj('chartDataApi', ['getChartDataByWidgetId'])
    siteLabelService = jasmine.createSpyObj('siteLabelService', ['extractSiteLabel'])
    fieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', ['getPeerGroupNOrEmptyMessage', 'getPeerGroupDataFromResults'])
    moment = momentSpy()
    scorecardTileConfiguration = jasmine.createSpyObj('scorecardTileConfiguration', ['baseConfiguration', 'configureChart'])
    widgetState = _widgetState_
    spyOn(widgetState, 'isError')
    widgetMessage = jasmine.createSpyObj('messages', ['get'])

    data = {
      response: {
        widgetDetail: {},
        results: [{}]
      }
    }

    resource = createResourceFake(data)
    chartDataApi.getChartDataByWidgetId.and.returnValue(resource)

    endState = { state: {}, data: {} }
    siteLabelService.extractSiteLabel.and.returnValue(siteLabel)
    scorecardTileService.calculateEndState.and.returnValue(endState)

    vm = $componentController('chartScorecardTile', {
      $interval: $interval,
      scorecardTileService: scorecardTileService,
      chartDataApi: chartDataApi,
      siteLabel: siteLabelService,
      jQuery: $,
      moment: moment,
      scorecardTileConfiguration: scorecardTileConfiguration,
      fieldPeerGroupService: fieldPeerGroupService,
      widgetState: widgetState,
      widgetMessage: widgetMessage
    })
  }))

  it('should initialize', function () {
    vm.$onInit()

    expect($interval).toHaveBeenCalled()
    expect($).toHaveBeenCalled()
  })

  it('should set siteLabel', function () {
    vm.$onInit()

    expect(resource.$promise.then).toHaveBeenCalled()
    expect(siteLabelService.extractSiteLabel).toHaveBeenCalledWith(data.response.widgetDetail)
    expect(vm.siteLabel).toBe(siteLabel)
  })

  it('getPeerGroupDataFromResults should be called', function () {
    vm.$onInit()

    expect(fieldPeerGroupService.getPeerGroupDataFromResults).toHaveBeenCalledWith(data.response.results)
  })

  describe('when results is falsy', function () {
    beforeEach(function () {
      data.response.results = null

      vm.$onInit()
    })

    it('should not set the benchmark period', function () {
      expect(scorecardTileService.getBenchmarkPeriod).not.toHaveBeenCalled()
    })
  })

  describe('when results is empty', function () {
    beforeEach(function () {
      data.response.results = []

      vm.$onInit()
    })

    it('should not set the benchmark period', function () {
      expect(scorecardTileService.getBenchmarkPeriod).not.toHaveBeenCalled()
    })
  })

  describe('when the chart data API throws', function () {
    beforeEach(function () {
      var reason = { status: 408, data: data }
      resource = createResourceFake(null, reason)
      chartDataApi.getChartDataByWidgetId.and.returnValue(resource)

      vm.$onInit()
    })

    it('should not set the benchmark period', function () {
      expect(vm.requestTimeout).toBe(true)
      expect(scorecardTileConfiguration.configureChart).toHaveBeenCalled()
    })
  })

  describe('finally', function () {
    var errorMessage = {}

    describe('state is an error', function () {
      beforeEach(function () {
        widgetState.isError.and.returnValue(true)
        scorecardTileService.calculateEndState.and.returnValue(endState)
        widgetMessage.get.and.returnValue(errorMessage)
        vm.$onInit()
      })

      it('should set error message based on state', function () {
        expect(resource.finally).toHaveBeenCalled()
        expect(scorecardTileService.calculateEndState).toHaveBeenCalledWith(vm)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(widgetMessage.get).toHaveBeenCalled()
        expect(vm.errorMessage).toBe(errorMessage)
      })
    })

    describe('state is not an error', function () {
      beforeEach(function () {
        widgetState.isError.and.returnValue(false)
        scorecardTileService.calculateEndState.and.returnValue(endState)
        vm.$onInit()
      })

      it('should set error message based on state', function () {
        expect(scorecardTileService.calculateEndState).toHaveBeenCalledWith(vm)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(widgetMessage.get).not.toHaveBeenCalled()
        expect(vm.errorMessage).toBe(null)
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

  function momentSpy (value) {
    return jasmine.createSpy().and.returnValue({
      subtract: jasmine.createSpy().and.returnValue({
        endOf: jasmine.createSpy().and.returnValue({
          format: jasmine.createSpy().and.returnValue(value)
        })
      })
    })
  }
})
