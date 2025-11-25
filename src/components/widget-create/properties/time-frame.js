'use strict'

angular.module('properties.timeFrame', ['utilityModule'])
  .factory('timeFrameProperty', [
    'moment',
    function (moment) {
      var dateFormat = 'MM/DD/YYYY'

      var property = {
        timeFrames: null
      }

      property.reset = function () {
        property.timeFrame = null
        property.timeFrames = null
        property.isToDate = false
      }

      property.isValidTimeFrameSelection = false

      // To Provide to Save And Edit Services
      property.getTimeFrame = function () {
        if (!property.timeFrame) { return null }

        var timeFrame = angular.copy(property.timeFrame)

        // its custom
        if (timeFrame.dateRange.dateType === 'custom') {
          if (property.isToDate) {
            timeFrame.dateRange.endDate = null
          }
          // its preset
        } else if (timeFrame.dateRange.dateType === 'preset') {
          timeFrame.dateRange.startDate = null
          timeFrame.dateRange.endDate = null
        }

        return timeFrame
      }

      // To set This service, reading from Edit Widget Object
      property.setTimeFrame = function (timeFrame) {
        property.isToDate = false
        // its custom
        if (timeFrame.isCustom) {
          if (timeFrame.dateRange.endDate == null) {
            property.isToDate = true
            timeFrame.dateRange.endDate = moment().format('MM/DD/YYYY')
          }

          // its preset
        } else {
          timeFrame.dateRange.startDate = null
          timeFrame.dateRange.endDate = null
        }

        return timeFrame
      }

      property.formattedCustomDate = function (startDate, endDate) {
        startDate = moment(startDate).format(dateFormat)

        if (endDate === null) {
          endDate = 'To Date'
        } else {
          endDate = moment(endDate).format(dateFormat)
        }

        return startDate + ' - ' + endDate
      }

      property.checkDateRangeValidity = function (entryStartDate, entryEndDate) {
        var startDate = moment(entryStartDate, dateFormat, true)
        var endDate = moment(entryEndDate, dateFormat, true)

        // MUTUAL
        // Date format is valid
        if (!startDate.isValid() || !endDate.isValid()) {
          return 'Please use a valid date format. ex. MM/DD/YYYY'
        }

        // compare the two dates
        if (endDate.isBefore(startDate)) {
          return 'Please choose an end date on or after the start date'
        }

        // START DATE
        // Is before 01/01/2012x
        if (startDate.isBefore(moment('01/01/2012', dateFormat))) {
          return 'Please choose a start date on or after 01/01/2012'
        }

        // is after Today
        var today = moment()
        if (startDate.isAfter(today) || endDate.isAfter(today)) {
          return 'Please choose a date on or before today'
        }

        return null
      }

      return property
    }])

