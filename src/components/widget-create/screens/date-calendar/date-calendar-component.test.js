'use strict'

describe('screens.dateCalendar.component', function () {
  var ctrl
  var scope
  var $componentController
  var timeFrameProperty = jasmine.createSpyObj('timeFrameProperty', ['checkDateRangeValidity'])
  var wizardFooterService = { nextShow: false }

  beforeEach(module('screens.dateCalendar.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  describe('initialize', function () {
    beforeEach(function () {
      setController()
    })
    it('should be defined with its default values', function () {
      expect(ctrl).toBeDefined()
      expect(wizardFooterService.nextShow).toBe(false)
    })
  })

  describe('checkDateRangeValidity() for custom dates', function () {
    beforeEach(function () {
      setController()
      timeFrameProperty.timeFrame = {
        dateRange: {
          startDate: 'START DATE',
          endDate: 'END DATE',
          dateType: 'custom'
        }
      }
    })

    it('nextShow should be false when custom date validation fails', function () {
      timeFrameProperty.checkDateRangeValidity.and.returnValue('ANY VALIDATION ERROR MESSAGE')
      scope.$digest()
      expect(wizardFooterService.nextShow).toBe(false)
    })
    it('nextShow should be true when custom date validation is successfull', function () {
      timeFrameProperty.checkDateRangeValidity.and.returnValue(null)
      scope.$digest()
      expect(wizardFooterService.nextShow).toBe(true)
    })
  })

  describe('Preset dates can be selected', function () {
    beforeEach(function () {
      setController()
      timeFrameProperty.timeFrame = {
        dateRange: {
          dateType: 'preset'
        }
      }
    })
    it('nextShow should be true when timeframe is preset', function () {
      scope.$digest()
      expect(wizardFooterService.nextShow).toBe(true)
    })
  })

  function setController () {
    ctrl = $componentController('screensDateCalendar', {
      $scope: scope,
      timeFrameProperty: timeFrameProperty,
      wizardFooterService: wizardFooterService
    })
  }
})
