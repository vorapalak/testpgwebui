'use strict'

angular.module('utilities.timeFrame', [])
  .factory('timeFrameUtility', [
    '$interpolate',
    'moment',
    '$filter',
    function ($interpolate, moment, $filter) {
      var utility = {}

      function getLabel(format, from, to) {
        var label = $interpolate('{{from}} - {{to}}')

        return label({
          from: from.format(format),
          to: to ? to.format(format) : 'To Date'
        })
      }

      utility.getLabel = function (timeFrame, dateFrom, dateTo) {
        switch (timeFrame.name) {
          case 'CustomDateRange':
            return customDateRangeLabel(dateFrom, dateTo)
          case 'LastWeek':
            return lastWeekLabel()
          case 'LastMonth':
            return lastMonthLabel()
          case 'LastQuarter':
            return lastQuarterLabel()
          case 'LastYear':
            return lastYearLabel()
          case 'MonthToDate':
            return monthToDateLabel()
          case 'QuarterToDate':
            return quarterToDateLabel()
          case 'YearToDate':
            return yearToDateLabel()
          default:
            console.error('Time frame not implemented: ' + timeFrame.name)
        }

        return null
      }

      utility.addDays = function (date, days) {
        var result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
      }

      //changes from yyyymmdd-string to date
      utility.stringToDate = function (date) {
        var slashdate = date.replace(/(\d{4})(\d{2})(\d{2})/, "$1/$2/$3");
        var dateConvert = new Date(slashdate);
        return dateConvert;
      }

      function customDateRangeLabel(dateFrom, dateTo) {
        var format = 'M/D/YY'
        var from = moment(dateFrom)
        var to = dateTo ? moment(dateTo) : null

        return getLabel(format, from, to)
      }

      function lastWeekLabel() {
        var from = moment().startOf('week').subtract(1, 'weeks')

        return weekLabel(from)
      }

      function lastMonthLabel() {
        var from = moment().startOf('month').subtract(1, 'months')

        return monthLabel(from)
      }

      function lastQuarterLabel() {
        var from = moment().startOf('quarter').subtract(1, 'quarters')

        return quarterLabel(from)
      }

      function lastYearLabel() {
        var from = moment().startOf('year').subtract(1, 'years')

        return yearLabel(from)
      }

      function monthToDateLabel() {
        var format = 'M/D/YY'
        var from = moment().startOf('month')

        return getLabel(format, from)
      }

      function quarterToDateLabel() {
        var format = 'M/D/YY'
        var from = moment().startOf('quarter')

        return getLabel(format, from)
      }

      function yearToDateLabel() {
        var format = 'M/D/YY'
        var from = moment().startOf('year')

        return getLabel(format, from)
      }

      function weekLabel(from) {
        var format = 'MMM D'
        var to = moment(from).endOf('week')

        return getLabel(format, from, to)
      }

      function monthLabel(from) {
        var format = 'MMM YYYY'

        return from.format(format)
      }

      function quarterLabel(from) {
        var format = 'MMM YY'
        var to = moment(from).endOf('quarter')

        return getLabel(format, from, to)
      }

      function yearLabel(from) {
        var format = 'YYYY'

        return from.format(format)
      }

      utility.getPeriods = function (timeFrame, count) {
        var unit
        var label

        switch (timeFrame.name) {
          case 'LastWeek':
            unit = 'week'
            label = weekLabel
            break
          case 'LastMonth':
            unit = 'month'
            label = monthLabel
            break
          case 'LastQuarter':
            unit = 'quarter'
            label = quarterLabel
            break
          case 'LastYear':
            unit = 'year'
            label = yearLabel
            break
          default:
            return null
        }

        var units = unit + 's'
        var periods = []

        for (var i = count; i > 0; i--) {
          var from = moment().startOf(unit).subtract(i, units)
          periods.push(label(from))
        }

        return periods
      }

      utility.getQuarterYearFromDate = function (date) {
        if (date == null || date == undefined)
          date = new Date();

        var month = date.getMonth() + 1;
        var quarter = (Math.ceil(month / 3));
        var year = date.getFullYear();

        var yearQuarter = { "year": year, "quarter": quarter };
        return yearQuarter;
      }

      utility.addMonths = function (date, value) {
        var d = new Date(date);
        var n = date.getDate();
        d.setDate(1);
        d.setMonth(d.getMonth() + value);
        d.setDate(Math.min(n, getDaysInMonth(d.getFullYear(), d.getMonth())));
        return d;
      }

      function isLeapYear(year) {
        return (((year % 4 === 0) && (year % 100 !== 0)) || (year % 400 === 0));
      }

      function getDaysInMonth(year, month) {
        return [31, (isLeapYear(year) ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month];
      }

      utility.getCorrespondingYearQuarterStart = function (endQuarter, endYear, numberOfQuarters) {
        var startYear = endYear;
        var startQuarter = endQuarter;

        if (numberOfQuarters == 8) {
          if (endQuarter === 4) {
            startYear = endYear - 1;
            startQuarter = 1;
          }
          else if (endQuarter === 3) {
            startYear = endYear - 2;
            startQuarter = 4;
          }
          else if (endQuarter === 2) {
            startYear = endYear - 2;
            startQuarter = 3;
          }
          else if (endQuarter === 1) {
            startYear = endYear - 2;
            startQuarter = 2;
          }
        }
        else if (numberOfQuarters == 9) {
          startYear = endYear - 2;
        }
        return { year: startYear, quarter: startQuarter };
      }

      utility.getQuarterYear = function (today) {
        const currentDate = new Date(today);
        var prevQuarterDay = utility.addMonths(today, -3);
        var prevQuarterDate = utility.getQuarterYearFromDate(prevQuarterDay);
        var prevQuarterLastDay = utility.stringToDate($filter('GetQuarterEndDate')(prevQuarterDate.year, prevQuarterDate.quarter));

        var nsciLag = utility.addDays(prevQuarterLastDay, 74);

        var retVal;
        if (nsciLag < currentDate) {
          retVal = utility.getQuarterYearFromDate(prevQuarterLastDay)
        }
        else {
          var prevTwoQuarterDate = prevQuarterLastDay;
          var prevTwoQuarters = utility.addMonths(prevTwoQuarterDate, -3);
          retVal = utility.getQuarterYearFromDate(prevTwoQuarters);
        }

        return retVal;
      }

      return utility
    }
  ])
