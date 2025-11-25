'use strict'

describe('chart.surveyItemComparison.service', function () {
  var target,
    $filter,
    jQuery,
    highcharts,
    metrics,
    twoDecimalPointNumber,
    titleCase,
    metricValue,
    widgetState,
    peergroup,
    widgetMessage

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  beforeEach(module('chart.surveyItemComparison.service', function ($provide) {
    $filter = spy()
    jQuery = spy()
    highcharts = spyObj('Highcharts', ['a'])
    metrics = spyObj('metrics', ['isRank', 'isScore', 'isTopBoxScore', 'isTopBoxRank', 'isMeanRank'])
    twoDecimalPointNumber = spy()
    titleCase = spy()
    metricValue = spy()
    widgetState = {
      isError: spy(),
      NO_DATA_AVAILABLE: 'NO_DATA_AVAILABLE',
      PEERGROUP_N_LESS_THAN_MINIMUM: 'PEERGROUP_N_LESS_THAN_MINIMUM',
      REQUEST_TIMEOUT: 'REQUEST_TIMEOUT',
      NO_SITE_PERMISSIONS: 'NO_SITE_PERMISSIONS',
      LOADED: 'LOADED'
    }
    peergroup = spyObj('peergroup', ['hasNLessThanMinimumN'])
    widgetMessage = spyObj('widgetMessage', ['get'])

    $filter.and.callFake(function (name) {
      switch (name) {
        case 'twoDecimalPointNumber':
          return twoDecimalPointNumber
        case 'titleCase':
          return titleCase
        case 'metricValue':
          return metricValue
        default:
          throw new Error('no spy configured for filter ' + name)
      }
    })

    $provide.value('$filter', $filter)
    $provide.value('jquery', jQuery)
    $provide.value('highcharts', highcharts)
    $provide.value('metrics', metrics)
    $provide.value('widgetState', widgetState)
    $provide.value('peergroup', peergroup)
    $provide.value('widgetMessage', widgetMessage)
  }))

  beforeEach(inject(function (surveyItemComparisonService) {
    target = surveyItemComparisonService
  }))

  describe('getLabelFormat (metric)', function () {
    var metric = {}

    afterEach(function () {
      expect(metrics.isTopBoxScore).toHaveBeenCalledWith(metric)
    })

    describe('given metric is TopBoxScore', function () {
      beforeEach(function () {
        metrics.isTopBoxScore.and.returnValue(true)
      })

      it('should return {value}%', function () {
        expect(target.getLabelFormat(metric)).toBe('{value}%')
      })
    })

    describe('given metric is NOT TopBoxScore', function () {
      beforeEach(function () {
        metrics.isTopBoxScore.and.returnValue(false)
      })

      it('should return {value}%', function () {
        expect(target.getLabelFormat(metric)).toBe('{value}')
      })
    })
  })

  describe('getDecimalPlaces (metric)', function () {
    var metric = {}

    afterEach(function () {
      expect(metrics.isRank).toHaveBeenCalledWith(metric)
    })

    describe('given metric is a rank metric', function () {
      beforeEach(function () {
        metrics.isRank.and.returnValue(true)
      })

      it('should return 0', function () {
        expect(target.getDecimalPlaces(metric)).toBe(0)
      })
    })

    describe('given metric is NOT a rank metric', function () {
      beforeEach(function () {
        metrics.isRank.and.returnValue(false)
      })

      it('should return 2', function () {
        expect(target.getDecimalPlaces(metric)).toBe(2)
      })
    })
  })

  describe('getTilteOffset (title)', function () {
    scenario('hello world', -33)
    scenario('test', -12)
    scenario('', 0)

    function scenario (title, expected) {
      describe('given title is "' + title + '"', function () {
        it('should return ' + expected, function () {
          expect(target.getTitleOffset(title)).toBe(expected)
        })
      })
    }
  })

  describe('getTooltip (metric, name, value, count, peerGroupN)', function () {
    var metric, name, value, count, titleCaseValue, metricValueValue, result, peerGroupN

    beforeEach(function () {
      metric = { name: {} }
      name = 'test name'
      value = 'test value'
      count = 'test count'
      titleCaseValue = 'title case value'
      titleCase.and.returnValue(titleCaseValue)
      metricValueValue = 'metric value value'
      metricValue.and.returnValue(metricValueValue)
      peerGroupN = 'N=1000'
    })

    afterEach(function () {
      expect(metrics.isScore).toHaveBeenCalledWith(metric)
      expect(titleCase).toHaveBeenCalledWith(metric.name)
    })

    describe('given metric is a score metric', function () {
      var twoDecimalValue

      beforeEach(function () {
        twoDecimalValue = 'test two decimal'
        metrics.isScore.and.returnValue(true)
        twoDecimalPointNumber.and.returnValue(twoDecimalValue)
        result = target.getTooltip(metric, name, value, count)
      })

      afterEach(function () {
        expect(metricValue).toHaveBeenCalledWith(twoDecimalValue, metric)
        expect(twoDecimalPointNumber).toHaveBeenCalledWith(value, 2)
        expect(titleCase).toHaveBeenCalledWith(metric.name)
      })

      it('should contain name', function () {
        expect(result).toMatch('Name:.*' + name)
      })

      it('should contain formatted metric name', function () {
        expect(result).toContain(titleCaseValue)
      })

      it('should contain formatted value', function () {
        expect(result).toContain(metricValueValue)
      })

      it('should contain survey count', function () {
        expect(result).toMatch('n\\s*=.*' + count)
      })

      it('should not contain peer group N', function () {
        expect(result).not.toContain(peerGroupN)
      })
    })

    describe('given metric is Rank metric', function () {
      beforeEach(function () {
        metrics.isScore.and.returnValue(false)
        metrics.isRank.and.returnValue(true)
        result = target.getTooltip(metric, name, value, count, peerGroupN)
      })

      afterEach(function () {
        expect(metricValue).toHaveBeenCalledWith(value, metric)
        expect(titleCase).toHaveBeenCalledWith(metric.name)
        expect(metrics.isRank).toHaveBeenCalledWith(metric)
      })

      it('should contain name', function () {
        expect(result).toMatch('Name:.*' + name)
      })

      it('should contain formatted metric name', function () {
        expect(result).toContain(titleCaseValue)
      })

      it('should contain formatted value', function () {
        expect(result).toContain(metricValueValue)
      })

      it('should contain survey count', function () {
        expect(result).toMatch('n\\s*=.*' + count)
      })

      it('should contain peerGroupN value', function () {
        expect(result).toContain(peerGroupN)
      })
    })
  })

  describe('widgetStateIsError (endState)', function () {
    var endState = {state: ''}
    var returnAssert = {isError: false}
    var returnValue
    beforeEach(function () {
      widgetState.isError.and.returnValue(returnAssert)
      returnValue = target.widgetStateIsError(endState)
    })
    it('the widgetState.isError should be called with state', function () {
      expect(returnValue).toBe(returnAssert)
      expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
    })
  })

  describe('getWidgetStateError (endState)', function () {
    var returnAssert = 'there is any error on widget'
    var returnValue
    var endState = {state: ''}
    beforeEach(function () {
      widgetMessage.get.and.returnValue(returnAssert)
      returnValue = target.getWidgetStateError(endState)
    })
    it('the widgetState.get should be called with state', function () {
      expect(widgetMessage.get).toHaveBeenCalledWith(endState.state, endState.data)
      expect(returnValue).toBe(returnAssert)
    })
  })

  describe('calculateEndState (vm)', function () {
    var endData

    beforeEach(function () {
      endData = {state: ''}
    })

    describe('when widgetState has requestTimeout', function () {
      var vm = { requestTimeout: true }
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.REQUEST_TIMEOUT
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be REQUEST_TIMEOUT', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has no hasSitesOnPermissions', function () {
      var vm = { hasSitesOnPermissions: false }
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.NO_SITE_PERMISSIONS
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be NO_SITE_PERMISSIONS', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has no surveyDataAvailable and peergroupN is not less than minimumn', function () {
      var vm = {hasSitesOnPermissions: true, surveyDataAvailable: false, resultData: null}
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.NO_DATA_AVAILABLE
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be NO_DATA_AVAILABLE', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has no surveyDataAvailable and peergroupN is less than minimumn', function () {
      var vm = {hasSitesOnPermissions: true, surveyDataAvailable: false, resultData: { peerGroupN: 6, peerGroupMinimumN: 7 }}
      var returnValue
      beforeEach(function () {
        peergroup.hasNLessThanMinimumN.and.returnValue(true)
        endData.state = widgetState.PEERGROUP_N_LESS_THAN_MINIMUM
        endData.data = vm.resultData.peerGroupMinimumN
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be PEERGROUP_N_LESS_THAN_MINIMUM', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has sites on permissions and survey data is available', function () {
      var vm = {hasSitesOnPermissions: true, surveyDataAvailable: true}
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.LOADED
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be LOADED', function () {
        expect(returnValue).toEqual(endData)
      })
    })
  })
})
