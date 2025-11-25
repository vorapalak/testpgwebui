describe('properties.timeFrame', function () {
  var property
  var validationMessages = {
    validDateFormat: 'Please use a valid date format. ex. MM/DD/YYYY',
    endAfterStart: 'Please choose an end date on or after the start date',
    startAfter2012: 'Please choose a start date on or after 01/01/2012',
    beforeToday: 'Please choose a date on or before today',
    valid: null
  } // validationMessages
  var spy = jasmine.createSpy
  var moment
  var startDateMoment = jasmine.createSpyObj('moment', ['isValid', 'isBefore', 'isAfter'])
  var endDateMoment = jasmine.createSpyObj('moment', ['isValid', 'isBefore', 'isAfter'])

  beforeEach(module('properties.timeFrame'))

  beforeEach(module(function ($provide) {
    moment = spy()
    $provide.value('moment', moment)
  }))

  beforeEach(inject(function ($injector) {
    property = $injector.get('timeFrameProperty')
  }))

  it('reset should nullify attributes', function () {
    property.timeFrames = []
    property.timeFrame = {}

    property.reset()

    expect(property.timeFrames).toBeNull()
    expect(property.timeFrame).toBeNull()
  })

  describe('when the timeFrame is null', function () {
    it('getTimeFrame returns null', function () {
      property.timeFrame = null

      expect(property.getTimeFrame()).toBeNull()
    })
  })

  describe('when the timeFrame is custom and is to date', function () {
    it('getTimeFrame value endDate is null', function () {
      property.isToDate = true
      property.timeFrame = {
        id: 1,
        name: 'Custom Date Range',
        dateRange: {
          dateType: 'custom',
          startDate: {},
          endDate: {}
        }
      }

      var timeFrame = property.getTimeFrame()

      expect(timeFrame).not.toBeNull()
      expect(timeFrame.dateRange.startDate).not.toBeNull()
      expect(timeFrame.dateRange.endDate).toBeNull()
    })
  })

  describe('when the timeFrame is preset', function () {
    it('getTimeFrame value startDate and endDate are null', function () {
      property.isToDate = true
      property.timeFrame = {
        id: 60,
        name: 'Last Month',
        dateRange: {
          dateType: 'preset',
          startDate: {},
          endDate: {}
        }
      }

      var timeFrame = property.getTimeFrame()

      expect(timeFrame).not.toBeNull()
      expect(timeFrame.dateRange.startDate).toBeNull()
      expect(timeFrame.dateRange.endDate).toBeNull()
    })
  })

  describe('check date range validity', function () {
    var startDate = 'Any Start Date'
    var endDate = 'Any End Date'
    var result

    beforeEach(function () {
      mockMoment(startDate, endDate)
      defaultMomentResults()
    })

    describe('start date is not valid', function () {
      beforeEach(function () {
        startDateMoment.isValid.and.returnValue(false)
        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('end date is invalid', function () {
        expect(result).toBe(validationMessages.validDateFormat)
      })
    })

    describe('end date is not valid', function () {
      beforeEach(function () {
        endDateMoment.isValid.and.returnValue(false)
        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('end date is invalid', function () {
        expect(result).toBe(validationMessages.validDateFormat)
      })
    })

    describe('end date must be after start date', function () {
      beforeEach(function () {
        endDateMoment.isBefore.and.returnValue(true)
        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('end date is before start date', function () {
        expect(result).toBe(validationMessages.endAfterStart)
      })
    })

    describe('start date must be before today', function () {
      beforeEach(function () {
        endDateMoment.isBefore.and.returnValue(false)

        startDateMoment.isBefore.and.returnValue(false)
        startDateMoment.isAfter.and.returnValue(true)

        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('start date is after today', function () {
        expect(result).toBe(validationMessages.beforeToday)
      })
    })

    describe('end date must be before today', function () {
      beforeEach(function () {
        endDateMoment.isBefore.and.returnValue(false)
        startDateMoment.isBefore.and.returnValue(false)

        startDateMoment.isAfter.and.returnValue(false)
        endDateMoment.isAfter.and.returnValue(true)

        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('end date is after today', function () {
        expect(result).toBe(validationMessages.beforeToday)
      })
    })

    describe('dates are valid', function () {
      beforeEach(function () {
        startDateMoment.isValid.and.returnValue(true)
        endDateMoment.isValid.and.returnValue(true)

        endDateMoment.isBefore.and.returnValue(false)
        startDateMoment.isBefore.and.returnValue(false)

        startDateMoment.isAfter.and.returnValue(false)
        endDateMoment.isAfter.and.returnValue(false)

        result = property.checkDateRangeValidity(startDate, endDate)
      })
      it('dates are valid', function () {
        expect(result).toBe(null)
      })
    })
  }) // validity range
  function defaultMomentResults () {
    startDateMoment.isValid.and.returnValue(true)
    endDateMoment.isValid.and.returnValue(true)

    startDateMoment.isBefore.and.returnValue(true)
    endDateMoment.isBefore.and.returnValue(true)

    startDateMoment.isAfter.and.returnValue(true)
    endDateMoment.isAfter.and.returnValue(true)
  }
  function mockMoment (startDate, endDate) {
    moment.and.callFake(function (date) {
      return date === startDate ? startDateMoment : endDateMoment
    })
  }
})
