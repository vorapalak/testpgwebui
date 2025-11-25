describe('utilities.timeFrame', function () {
  describe('with fake dependencies', function () {
    var timeFrameUtility
    var $interpolateSpy
    var momentSpy
    var label
    var dateTime
    var formatted
    var interpolated

    beforeEach(module('utilities.timeFrame'))

    beforeEach(module(function ($provide) {
      interpolated = ''
      label = jasmine.createSpy('label')
      label.and.returnValue(interpolated)
      $interpolateSpy = jasmine.createSpy('$interpolate')
      $interpolateSpy.and.returnValue(label)

      formatted = {}
      dateTime = jasmine.createSpyObj('dateTime', ['endOf', 'format', 'startOf', 'subtract'])
      dateTime.endOf.and.returnValue(dateTime)
      dateTime.format.and.returnValue(formatted)
      dateTime.startOf.and.returnValue(dateTime)
      dateTime.subtract.and.returnValue(dateTime)
      momentSpy = jasmine.createSpy('moment')
      momentSpy.and.returnValue(dateTime)

      $provide.value('$interpolate', $interpolateSpy)
      $provide.value('moment', momentSpy)
    }))

    beforeEach(inject(function (_timeFrameUtility_) {
      timeFrameUtility = _timeFrameUtility_
    }))

    it('when time frame is custom date range', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00'
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(2)
      expect(momentSpy.calls.argsFor(0)).toEqual([widgetDetail.dateFrom])
      expect(momentSpy.calls.argsFor(1)).toEqual([widgetDetail.dateTo])
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format.calls.count()).toEqual(2)
      expect(dateTime.format).toHaveBeenCalledWith('M/D/YY')
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: formatted }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is custom date range to date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(momentSpy).toHaveBeenCalledWith(widgetDetail.dateFrom)
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format.calls.count()).toEqual(1)
      expect(dateTime.format).toHaveBeenCalledWith('M/D/YY')
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: 'To Date' }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is last week', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastWeek' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(2)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('week')
      expect(dateTime.endOf.calls.count()).toEqual(1)
      expect(dateTime.endOf).toHaveBeenCalledWith('week')
      expect(dateTime.subtract.calls.count()).toEqual(1)
      expect(dateTime.subtract.calls.argsFor(0)).toEqual([1, 'weeks'])
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format).toHaveBeenCalledWith('MMM D')
      expect(dateTime.format.calls.count()).toEqual(2)
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: formatted }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is last month', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastMonth' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('month')
      expect(dateTime.subtract.calls.count()).toEqual(1)
      expect(dateTime.subtract).toHaveBeenCalledWith(1, 'months')
      expect($interpolateSpy).not.toHaveBeenCalled()
      expect(dateTime.format).toHaveBeenCalledWith('MMM YYYY')
      expect(timeFrameLabel).toBe(formatted)
    })

    it('when time frame is last quarter', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastQuarter' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(2)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('quarter')
      expect(dateTime.endOf.calls.count()).toEqual(1)
      expect(dateTime.endOf).toHaveBeenCalledWith('quarter')
      expect(dateTime.subtract.calls.count()).toEqual(1)
      expect(dateTime.subtract.calls.argsFor(0)).toEqual([1, 'quarters'])
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format).toHaveBeenCalledWith('MMM YY')
      expect(dateTime.format.calls.count()).toEqual(2)
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: formatted }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is last year', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastYear' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('year')
      expect(dateTime.subtract.calls.count()).toEqual(1)
      expect(dateTime.subtract).toHaveBeenCalledWith(1, 'years')
      expect($interpolateSpy).not.toHaveBeenCalled()
      expect(dateTime.format).toHaveBeenCalledWith('YYYY')
      expect(timeFrameLabel).toBe(formatted)
    })

    it('when time frame is month-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'MonthToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('month')
      expect(dateTime.subtract).not.toHaveBeenCalled()
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format.calls.count()).toEqual(1)
      expect(dateTime.format).toHaveBeenCalledWith('M/D/YY')
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: 'To Date' }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is quarter-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'QuarterToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('quarter')
      expect(dateTime.subtract).not.toHaveBeenCalled()
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format.calls.count()).toEqual(1)
      expect(dateTime.format).toHaveBeenCalledWith('M/D/YY')
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: 'To Date' }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is year-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'YearToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy.calls.count()).toEqual(1)
      expect(dateTime.startOf.calls.count()).toEqual(1)
      expect(dateTime.startOf).toHaveBeenCalledWith('year')
      expect(dateTime.subtract).not.toHaveBeenCalled()
      expect($interpolateSpy).toHaveBeenCalledWith('{{from}} - {{to}}')
      expect(dateTime.format.calls.count()).toEqual(1)
      expect(dateTime.format).toHaveBeenCalledWith('M/D/YY')
      expect(label).toHaveBeenCalledWith(jasmine.objectContaining({ from: formatted, to: 'To Date' }))
      expect(timeFrameLabel).toBe(interpolated)
    })

    it('when time frame is not implemented', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: '' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(momentSpy).not.toHaveBeenCalled()
      expect(dateTime.startOf).not.toHaveBeenCalled()
      expect(dateTime.subtract).not.toHaveBeenCalled()
      expect($interpolateSpy).not.toHaveBeenCalled()
      expect(dateTime.format).not.toHaveBeenCalled()
      expect(label).not.toHaveBeenCalled()
      expect(timeFrameLabel).toBeNull()
    })

    it('when getting last week period labels', function () {
      var timeFrame = { name: 'LastWeek' }
      var periodCount = 3

      var periods = timeFrameUtility.getPeriods(timeFrame, periodCount)

      expect(periods).not.toBeNull()
      expect(momentSpy.calls.count()).toEqual(6)
      expect(dateTime.format.calls.count()).toEqual(6)
      expect(dateTime.format).toHaveBeenCalledWith('MMM D')
    })

    it('when getting last month period labels', function () {
      var timeFrame = { name: 'LastMonth' }
      var periodCount = 3

      var periods = timeFrameUtility.getPeriods(timeFrame, periodCount)

      expect(periods).not.toBeNull()
      expect(momentSpy.calls.count()).toEqual(3)
      expect(dateTime.format.calls.count()).toEqual(3)
      expect(dateTime.format).toHaveBeenCalledWith('MMM YYYY')
    })

    it('when getting last quarter period labels', function () {
      var timeFrame = { name: 'LastQuarter' }
      var periodCount = 3

      var periods = timeFrameUtility.getPeriods(timeFrame, periodCount)

      expect(periods).not.toBeNull()
      expect(momentSpy.calls.count()).toEqual(6)
      expect(dateTime.format.calls.count()).toEqual(6)
      expect(dateTime.format).toHaveBeenCalledWith('MMM YY')
    })

    it('when getting last year period labels', function () {
      var timeFrame = { name: 'LastYear' }
      var periodCount = 3

      var periods = timeFrameUtility.getPeriods(timeFrame, periodCount)

      expect(periods).not.toBeNull()
      expect(momentSpy.calls.count()).toEqual(3)
      expect(dateTime.format.calls.count()).toEqual(3)
      expect(dateTime.format).toHaveBeenCalledWith('YYYY')
    })

    it('when getting period labels and the time frame is invalid', function () {
      var timeFrame = { name: '' }
      var periodCount = 3

      var periods = timeFrameUtility.getPeriods(timeFrame, periodCount)

      expect(momentSpy).not.toHaveBeenCalled()
      expect(dateTime.startOf).not.toHaveBeenCalled()
      expect(dateTime.subtract).not.toHaveBeenCalled()
      expect($interpolateSpy).not.toHaveBeenCalled()
      expect(dateTime.format).not.toHaveBeenCalled()
      expect(label).not.toHaveBeenCalled()
      expect(periods).toBeNull()
    })

    it('when getting quarter/year from date', function () {
      var date = new Date("11-01-2019");
      var quarterYearFromDate = timeFrameUtility.getQuarterYearFromDate(date);
      var expected = { "year": 2019, "quarter": 4 };

      expect(quarterYearFromDate).toEqual(expected);
    })
  })

  describe('with integrated dependencies', function () {
    var timeFrameUtility
    var moment

    beforeEach(module('utilities.timeFrame'))
    beforeEach(module('utilityModule.moment'))

    beforeEach(inject(function (_moment_, _timeFrameUtility_) {
      moment = _moment_
      timeFrameUtility = _timeFrameUtility_
    }))

    it('when time frame is custom date range', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: '2017-02-28T00:00:00'
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment(widgetDetail.dateFrom).format('M/D/YY')
      var to = moment(widgetDetail.dateTo).format('M/D/YY')
      var expected = from + ' - ' + to

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is custom date range to date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'CustomDateRange' },
        dateFrom: '2017-01-01T00:00:00',
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment(widgetDetail.dateFrom).format('M/D/YY')
      var expected = from + ' - To Date'

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is last week', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastWeek' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().subtract(7, 'days').startOf('week').format('MMM D')
      var to = moment().subtract(7, 'days').endOf('week').format('MMM D')
      var expected = from + ' - ' + to

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is last month', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastMonth' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().subtract(1, 'months').startOf('month').format('MMM YYYY')
      var expected = from

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is last quarter', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastQuarter' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().subtract(3, 'months').startOf('quarter').format('MMM YY')
      var to = moment().subtract(3, 'months').endOf('quarter').format('MMM YY')
      var expected = from + ' - ' + to

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is last year', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'LastYear' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().subtract(1, 'years').startOf('year').format('YYYY')
      var expected = from

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is month-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'MonthToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().startOf('month').format('M/D/YY')
      var expected = from + ' - To Date'

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is quarter-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'QuarterToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().startOf('quarter').format('M/D/YY')
      var expected = from + ' - To Date'

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is year-to-date', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: 'YearToDate' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      var from = moment().startOf('year').format('M/D/YY')
      var expected = from + ' - To Date'

      expect(timeFrameLabel).toEqual(expected)
    })

    it('when time frame is not implemented', function () {
      var widgetDetail = {
        widgetTypeTimeframe: { name: '' },
        dateFrom: null,
        dateTo: null
      }

      var timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      expect(timeFrameLabel).toBeNull()
    })
  })

  describe('quarter should be picked based on 75 day rule', function () {
    var timeFrameUtility, moment;

    beforeEach(module('utilities.timeFrame'));
    beforeEach(module('utilityModule'));

    beforeEach(inject(function (_moment_, _timeFrameUtility_) {
      moment = _moment_;
      timeFrameUtility = _timeFrameUtility_;
    }));

    it('todays date: feb 28th 2019 - should pick q3, 75 days not completed', function () {
      var today = new Date(2019, 01, 28);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2018, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: march 5th 2019 - should pick q3, 75 days not completed', function () {
      var today = new Date(2019, 02, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2018, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: december 14th 2019 - switching from q2 to q3', function () {
      var today = new Date(2019, 11, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: december 15th 2019 - should pick q3, day after switch', function () {
      var today = new Date(2019, 11, 15);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: december 31st 2019 - should pick q3, 75 days not completed', function () {
      var today = new Date(2019, 11, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: jan 5th 2020 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 0, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: jan 31st 2020 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 0, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: feb 5th 2020 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 01, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: feb 28th 2020 - should pick q3, 75 days not completed - also testing leap year', function () {
      var today = new Date(2020, 01, 28);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: feb 29th 2020 - should pick q3, 75 days not completed - also testing leap year', function () {
      var today = new Date(2020, 01, 29);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: march 5th 2020 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 02, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: march 13th 2020 - should pick q3, 2 days before switch', function () {
      var today = new Date(2020, 02, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: march 14th 2020 - should pick q3, last day before switch', function () {
      var today = new Date(2020, 02, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: march 15th 2020 - switching from q3 to q4', function () {
      var today = new Date(2020, 02, 15);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: march 16th 2020 - should pick q4, day after switch', function () {
      var today = new Date(2020, 02, 16);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: march 31st 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 02, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: april 5th 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 03, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: april 30th 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 03, 30);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: may 5th 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 04, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: may 31st 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 04, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: june 5th 2020 - should pick q4, 75 days not completed', function () {
      var today = new Date(2020, 05, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: june 12th 2020 - should pick q4, 2 days before switch', function () {
      var today = new Date(2020, 05, 12);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: june 13th 2020 - should pick q4, last day', function () {
      var today = new Date(2020, 05, 13);
      var result = timeFrameUtility.getQuarterYear(today);
      var fourthQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(fourthQuarterResult);
    });

    it('todays date: june 14th 2020 - switching from q4 2019 to q1 2020', function () {
      var today = new Date(2020, 05, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: june 15th 2020 - should pick q1 2020, day after switch', function () {
      var today = new Date(2020, 05, 15);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: june 30th 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 05, 30);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: july 5th 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 06, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: july 31st 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 06, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: august 5th 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 07, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: august 31st 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 07, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: september 5th 2020 - should pick q1, 75 days not completed', function () {
      var today = new Date(2020, 08, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: september 11th 2020 - should pick q1, 2 days before switch', function () {
      var today = new Date(2020, 08, 11);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: september 12th 2020 - should pick q1, last day', function () {
      var today = new Date(2020, 08, 12);
      var result = timeFrameUtility.getQuarterYear(today);
      var firstQuarterResult = { "year": 2020, "quarter": 1 };
      expect(result).toEqual(firstQuarterResult);
    });

    it('todays date: september 13th 2020 - switching from q1 to q2', function () {
      var today = new Date(2020, 08, 13);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: september 14th 2020 - should pick q2, day after switch', function () {
      var today = new Date(2020, 08, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: september 30th 2020 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 08, 30);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: october 5th 2020 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 09, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: october 31st 2020 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 09, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: november 5th 2020 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 10, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: november 30th 202 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 10, 30);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: december 5th 2020 - should pick q2, 75 days not completed', function () {
      var today = new Date(2020, 11, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: december 12th 2020 - should pick q2, 2 days before switch', function () {
      var today = new Date(2020, 11, 12);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: december 13th 2020 - should pick q2, last day', function () {
      var today = new Date(2020, 11, 13);
      var result = timeFrameUtility.getQuarterYear(today);
      var secondQuarterResult = { "year": 2020, "quarter": 2 };
      expect(result).toEqual(secondQuarterResult);
    });

    it('todays date: december 14th 2020 - switching from q2 to q3', function () {
      var today = new Date(2020, 11, 14);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2020, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: december 15th 2020 - should pick q3, day after switch', function () {
      var today = new Date(2020, 11, 15);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2020, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: december 31st 2020 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 11, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2020, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: january 5th 2021 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 2, 05);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 3 };
      expect(result).toEqual(thirdQuarterResult);
    });

    it('todays date: january 31st 2021 - should pick q3, 75 days not completed', function () {
      var today = new Date(2020, 2, 31);
      var result = timeFrameUtility.getQuarterYear(today);
      var thirdQuarterResult = { "year": 2019, "quarter": 4 };
      expect(result).toEqual(thirdQuarterResult);
    });
  });
})