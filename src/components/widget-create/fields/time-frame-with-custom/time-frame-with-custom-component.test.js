'use strict'

describe('fields.timeFrameWithCustom.component', function () {
  var ctrl
  var $componentController
  var scope
  var $filter
  var timeFrameProperty = jasmine.createSpyObj('timeFrameProperty', ['checkDateRangeValidity', 'reset'])
  var apiFactory = {}
  var widgetTypeApi = jasmine.createSpyObj('widgetTypeApi', ['get'])
  var _ = jasmine.createSpyObj('_', ['findWhere', 'each'])
  var wizardFooterService = { nextShow: true }
  var wizardContainerService = { activeWizard: { current: { id: 1 } } }
  var validationResult = 'VALID'
  var timeFrames
  var result
  var resource

  beforeEach(module('fields.timeFrameWithCustom.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    timeFrameProperty.checkDateRangeValidity.and.returnValue(validationResult)
  })

  describe('initialize with SIT widget', function () {
    beforeEach(function () {
      setController()
    })

    it('should be defined', function () {
      expect(ctrl).toBeDefined()
    })

    it('custom date options should be disabled', function () {
      expect(ctrl.disableCustomTimeframe).toBe(true)
      expect(ctrl.isCustomDateRange).toBe(false)
    })

    it('should set fieldVm timeframe properties if timeFrameProperty.timeFrame is populated', function () {
      timeFrameProperty.isToDate = true

      ctrl.$onInit()

      expect(ctrl.isToDate).toBe(true)
    })

    it('should retrieve time frames from API when timeframes is null', function () {
      timeFrameProperty.timeFrames = null
      timeFrameProperty.timeFrame = null

      ctrl.$onInit()

      _.each.and.returnValue({})

      expect(widgetTypeApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        widgetTypeId: 1,
        actionName: 'timeframes'
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
    })

    it('should set fieldVm timeframe properties if timeFrameProperty.timeFrames is populated', function () {
      timeFrameProperty.timeFrame = null
      timeFrameProperty.timeFrames = {}

      ctrl.$onInit()

      expect(ctrl.timeFrames).toBeDefined()
    })

    it('checkDateValidity validates date using timeFrameProperty', function () {
      var startDate = 'START'
      var endDate = 'END'

      ctrl.checkDateRangeValidity(startDate, endDate)

      expect(timeFrameProperty.checkDateRangeValidity).toHaveBeenCalledWith(startDate, endDate)
      expect(ctrl.dateErrorMessage).toBe(validationResult)
    })
  })

  describe('initialize with widget that allows custom dates', function () {
    beforeEach(function () {
      wizardContainerService = { activeWizard: { current: { id: 3 } } }
      setController()
    })

    it('should be defined', function () {
      expect(ctrl).toBeDefined()
    })

    it('custom date options should not be disabled', function () {
      expect(ctrl.disableCustomTimeframe).toBe(false)
    })
  })

  describe('applyIsDisabled', function () {
    beforeEach(function () {
      setController()
      ctrl.timeFrame = { dateRange: { startDate: 'START', endDate: 'END' } }
      ctrl.dateErrorMessage = undefined
    })

    it('should return false when all validations pass', function () {
      var actualResult = ctrl.applyIsDisabled()

      expect(actualResult).toBe(false)
    })

    it('should return true when timeFrame is null/undefined', function () {
      ctrl.timeFrame = undefined

      var actualResult = ctrl.applyIsDisabled()

      expect(actualResult).toBe(true)
    })

    it('should return true when dataError has message', function () {
      ctrl.dateErrorMessage = 'HAS ERROR'

      var actualResult = ctrl.applyIsDisabled()

      expect(actualResult).toBe(true)
    })

    it('should return true when dateRange.startDate is empty', function () {
      ctrl.timeFrame = { dateRange: { startDate: undefined, endDate: 'END' } }

      var actualResult = ctrl.applyIsDisabled()

      expect(actualResult).toBe(true)
    })

    it('should return true when dateRange.endDate is empty', function () {
      ctrl.timeFrame = { dateRange: { startDate: 'START', endDate: undefined } }

      var actualResult = ctrl.applyIsDisabled()

      expect(actualResult).toBe(true)
    })
  })

  describe('cancelCustomSelection', function () {
    beforeEach(function () {
      setController()
    })

    it('should set hideCustomCalendar to true', function () {
      ctrl.hideCustomCalendar = false

      ctrl.cancelCustomSelection()

      expect(ctrl.hideCustomCalendar).toBe(true)
    })
  })

  describe('openCalendar', function () {
    beforeEach(function () {
      setController()
    })

    it('should set hideCustomCalendar to false and firstCustomLoad to false when firstCustomLoad is true', function () {
      ctrl.hideCustomCalendar = true
      ctrl.firstCustomLoad = true

      ctrl.openCalendar()

      expect(ctrl.hideCustomCalendar).toBe(false)
      expect(ctrl.firstCustomLoad).toBe(false)
    })

    it('should set hideCustomCalendar to false when firstCustomLoad is false', function () {
      ctrl.hideCustomCalendar = true
      ctrl.firstCustomLoad = false

      ctrl.openCalendar()

      expect(ctrl.hideCustomCalendar).toBe(false)
    })
  })

  describe('watch on isCustomDateRange', function () {
    beforeEach(function () {
      setController()
    })

    it('should set timeframe to empty when isCustomDateRange is updated to true ', function () {
      ctrl.isCustomDateRange = true

      scope.$apply()

      expect(ctrl.timeFrame === '').toBeTruthy()
    })

    it('should not change timeframe when isCustomDateRange is updated to false', function () {
      ctrl.timeFrame = 'Last Month'
      ctrl.isCustomDateRange = false

      scope.$apply()

      expect(ctrl.timeFrame === 'Last Month').toBeTruthy()
    })
  })

  describe('watch on timeFrame', function () {
    beforeEach(function () {
      setController()
    })

    it('should set calendarSpecificDateRange to undefined when timeframe is not custom', function () {
      ctrl.timeFrame = {
        isCustom: false
      }

      scope.$apply()

      expect(ctrl.calendarSpecificDateRange).toBe(undefined)
    })

    it('should set calendarSpecificDateRange when timeframe is custom', function () {
      ctrl.timeFrame = {
        isCustom: true,
        dateRange: {}
      }

      scope.$apply()

      expect(ctrl.calendarSpecificDateRange).toBeDefined()
      expect(ctrl.hideCustomCalendar).toBe(true)
    })
  })

  describe('watch on calendarSpecificDateRange', function () {
    beforeEach(function () {
      setController()

      ctrl.timeFrame = { dateRange: { dateType: 'custom' } }
    })

    it('should set isCustomDateRange to true when timeframe is custom', function () {
      scope.$apply()

      expect(ctrl.isCustomDateRange).toBe(true)
    })

    it('should set isCustomDateRange to true when timeframe is custom and firstCustomLoad is true', function () {
      ctrl.firstCustomLoad = true

      scope.$apply()

      expect(ctrl.isCustomDateRange).toBe(true)
      expect(ctrl.firstCustomLoad).toBe(false)
    })
  })

  describe('fieldFocus', function () {
    beforeEach(function () {
      setController()
    })

    it('should set custom to true when isCustomDateRange is false', function () {
      ctrl.isCustomDateRange = false
      ctrl.customDateObj.dateRange = {
        name: 'Custom Date Range',
        startDate: '',
        endDate: ''
      }

      _.findWhere.and.returnValue(ctrl.customDateObj)

      ctrl.fieldFocus()

      expect(ctrl.isCustomDateRange).toBe(true)
    })

    it('should set custom to true when isCustomDateRange is true and startDate and endDate are empty', function () {
      ctrl.isCustomDateRange = true
      ctrl.customDateObj.dateRange = {
        name: 'Custom Date Range',
        startDate: '',
        endDate: ''
      }

      _.findWhere.and.returnValue(ctrl.customDateObj)

      ctrl.fieldFocus()

      expect(ctrl.isCustomDateRange).toBe(true)
    })

    it('should not change isCustomDateRange when it is true and startDate and endDate are not empty', function () {
      ctrl.isCustomDateRange = true
      ctrl.customDateObj.dateRange = {
        name: 'Custom Date Range',
        startDate: '1/1/2017',
        endDate: '1/1/2017'
      }

      ctrl.fieldFocus()

      expect(ctrl.isCustomDateRange).toBe(true)
    })
  })

  describe('changeisToDate', function () {
    beforeEach(function () {
      setController()
    })

    it('should set endDateLabel to To Date when to date is selected for custom date range and endDate is currently empty', function () {
      ctrl.isToDate = true
      ctrl.isCustomDateRange = true
      ctrl.customDateObj.dateRange = {
        startDate: '',
        endDate: ''
      }

      ctrl.changeisToDate()

      expect(ctrl.endDateLabel === 'To Date').toBeTruthy()
    })

    it('should set endDateLabel to To Date when to date is selected for custom date range and enDate is not empty', function () {
      ctrl.isToDate = true
      ctrl.isCustomDateRange = true
      ctrl.customDateObj.dateRange = {
        startDate: '1/1/2017',
        endDate: '2/1/2017'
      }
      ctrl.changeisToDate()

      expect(ctrl.endDateLabel === 'To Date').toBeTruthy()
    })

    it('should reset startDate and endDate of calendarSpecificDateRange to their default values when To Date is not selected for custom date range', function () {
      ctrl.isToDate = false

      ctrl.changeisToDate()

      expect(wizardFooterService.nextShow).toBe(false)
      expect(ctrl.calendarSpecificDateRange.startDate).toBe('START DATE')
      expect(ctrl.calendarSpecificDateRange.endDate).toBe('END DATE')
    })
  })

  describe('applyTimeframe', function () {
    beforeEach(function () {
      setController()
    })

    it('should set timeFrameProperty attributes correctly', function () {
      ctrl.isToDate = false
      ctrl.timeFrames = {}
      ctrl.timeFrame = 1
      ctrl.hideCustomCalendar = false

      ctrl.applyTimeframe()

      expect(ctrl.hideCustomCalendar).toBe(true)
      expect(timeFrameProperty.timeFrame === ctrl.timeFrame).toBeTruthy()
      expect(timeFrameProperty.timeFrames === ctrl.timeFrames).toBeTruthy()
      expect(timeFrameProperty.isToDate === ctrl.isToDate).toBeTruthy()
      expect(timeFrameProperty.isValidTimeFrameSelection).toBe(true)
    })
  })

  describe('resetDateIfOutOfRange', function () {
    beforeEach(function () {
      setController()
    })

    it('should set startDate to 01/01/2012 when selected start date for custom dates is before that date', function () {
      ctrl.customDateObj.dateRange.startDate = '01/01/2010'

      ctrl.resetDateIfOutOfRange(ctrl.customDateObj.dateRange.startDate)

      expect(ctrl.customDateObj.dateRange.startDate === '01/01/2012').toBeTruthy()
    })

    it('should not change startDate when start date for custom dates is after 01/01/2012', function () {
      ctrl.customDateObj.dateRange.startDate = '02/01/2013'

      ctrl.resetDateIfOutOfRange(ctrl.customDateObj.dateRange.startDate)

      expect(ctrl.customDateObj.dateRange.startDate === '02/01/2013').toBeTruthy()
    })

    it('should not change startDate when start date for custom dates is equal 01/01/2012', function () {
      ctrl.customDateObj.dateRange.startDate = '01/01/2012'

      ctrl.resetDateIfOutOfRange(ctrl.customDateObj.dateRange.startDate)

      expect(ctrl.customDateObj.dateRange.startDate === '01/01/2012').toBeTruthy()
    })
  })

  function createResourceFake (result, reason) {
    var then = function (successCallback, errorCallback) {
      if (result) successCallback(result)
      else errorCallback(reason)
    }

    var promise = jasmine.createSpyObj('$promise', ['then'])
    promise.then.and.callFake(then)

    var resource = { $promise: promise }

    return resource
  }

  function setController () {
    var injections = {
      $scope: scope,
      $filter: $filter,
      timeFrameProperty: timeFrameProperty,
      apiFactory: apiFactory,
      widgetTypeApi: widgetTypeApi,
      wizardContainerService: wizardContainerService,
      moment: moment,
      _: _,
      wizardFooterService: wizardFooterService
    }

    var bindings = {}

    ctrl = $componentController('fieldsTimeFrameWithCustom', injections, bindings)

    ctrl.customDateObj = {
      dateRange: {
        startDate: 'START DATE',
        endDate: 'END DATE'
      }
    }

    result = { response: { timeFrames: timeFrames } }
    resource = createResourceFake(result)
    widgetTypeApi.get.and.returnValue(resource)
  }
})
