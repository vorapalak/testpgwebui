'use strict'

angular.module('fields.timeFrameWithCustom.component', [])
  .component('fieldsTimeFrameWithCustom', {
    templateUrl: 'components/widget-create/fields/time-frame-with-custom/time-frame-with-custom.html',
    controllerAs: 'fieldVm',
    controller: [
      '$scope',
      '$filter',
      'timeFrameProperty',
      'apiFactory',
      'widgetTypeApi',
      'wizardContainerService',
      'moment',
      '_',
      'wizardFooterService',
      function (
        $scope,
        $filter,
        timeFrameProperty,
        apiFactory,
        widgetTypeApi,
        wizardContainerService,
        moment,
        _,
        wizardFooterService) {
        var fieldVm = this

        var dateFormat = 'MM/DD/YYYY'

        fieldVm.isValidDateRange = false
        fieldVm.isCustomDateRange = false
        fieldVm.hideCustomCalendar = true

        fieldVm.dateErrorMessage = ''
        fieldVm.customTimeframeFilter = 'Custom Date Range'

        fieldVm.setCustomAndResetDateRange = true
        fieldVm.firstCustomLoad = false

        fieldVm.customDateOptions = {
          updateOn: 'blur'
        }

        fieldVm.dateErrorMessage = ''

        fieldVm.isToDate = angular.copy(fieldVm.isToDate)
        fieldVm.timeFrames = angular.copy(fieldVm.timeFrames)

        var timeframeSelectedId = (fieldVm.timeFrame) ? fieldVm.timeFrame.id : null
        fieldVm.timeFrame = _.findWhere(fieldVm.timeFrames, { id: timeframeSelectedId })
        fieldVm.customDateObj = _.findWhere(fieldVm.timeFrames, { name: 'CustomDateRange' }) || _.findWhere(fieldVm.timeFrames, { name: 'Custom Date Range' })

        var widgetTypeId = wizardContainerService.activeWizard.current.id

        // Disable Custom Time Frame in Survey Item Trend AKA widgetTypeId === 1
        fieldVm.disableCustomTimeframe = false
        fieldVm.hideCustomCalendar = true
        fieldVm.isEditMode = false
        if (widgetTypeId === 1) {
          fieldVm.disableCustomTimeframe = true
          fieldVm.isCustomDateRange = false
        }

        // Push values down to the calendar
        $scope.$watch('fieldVm.timeFrame', function (newValue, oldValue) {
          fieldVm.todaysDate = moment().format(dateFormat)
          fieldVm.startDateLabel = ''
          fieldVm.endDateLabel = ''

          if (typeof newValue !== 'undefined' && newValue !== null) {
            fieldVm.calendarSpecificDateRange = angular.copy(newValue.dateRange)
            if (newValue.isCustom === false) {
              fieldVm.applyTimeframe()
            }
          } else {
            fieldVm.calendarSpecificDateRange = undefined
          }
        }, true)

        // Pull it out to the calendar
        $scope.$watch('fieldVm.calendarSpecificDateRange', function (newDateRange, oldDateRange) {
          if (typeof newDateRange !== 'undefined') {
            if (newDateRange.dateType === 'custom') {
              if (fieldVm.firstCustomLoad === true) {
                fieldVm.startDateLabel = angular.copy(newDateRange.startDate)

                if (fieldVm.isToDate) {
                  fieldVm.endDateLabel = 'To Date'
                } else {
                  fieldVm.endDateLabel = angular.copy(newDateRange.endDate)
                }

                fieldVm.isCustomDateRange = true
                fieldVm.firstCustomLoad = false
              } else {
                fieldVm.isCustomDateRange = true
              }

              if (fieldVm.customDateObj) {
                fieldVm.customDateObj.dateRange = angular.copy(newDateRange)
                fieldVm.timeFrame = fieldVm.customDateObj
                fieldVm.checkDateRangeValidity(fieldVm.customDateObj.dateRange.startDate, fieldVm.customDateObj.dateRange.endDate)
              }
            } else {
              fieldVm.isCustomDateRange = false
              fieldVm.isToDate = false
              if (fieldVm.customDateObj) {
                fieldVm.customDateObj.dateRange.startDate = ''
                fieldVm.customDateObj.dateRange.endDate = ''
              }
            }
          } else {
            if (typeof oldDateRange !== 'undefined' && oldDateRange !== 'undefined' && oldDateRange.dateType === 'custom') {
              if (fieldVm.firstCustomLoad === true) {
                fieldVm.firstCustomLoad = false
                fieldVm.isCustomDateRange = false
              } else {
                fieldVm.isCustomDateRange = true
              }
              if (fieldVm.customDateObj) {
                fieldVm.customDateObj.dateRange = angular.copy(oldDateRange)
                fieldVm.timeFrame = fieldVm.customDateObj
                fieldVm.checkDateRangeValidity(fieldVm.customDateObj.dateRange.startDate, fieldVm.customDateObj.dateRange.endDate)
              }
            }
          }
        }, true)

        $scope.$watch('fieldVm.isCustomDateRange', function (newValue) {
          if (fieldVm.isCustomDateRange === true) {
            fieldVm.customDateObj = _.findWhere(fieldVm.timeFrames, { name: 'CustomDateRange' }) || _.findWhere(fieldVm.timeFrames, { name: 'Custom Date Range' })
            fieldVm.timeFrame = ''
          }
        })

        // Set the Custom Date Range Properties
        // Done when Custom Fields are activated
        fieldVm.setCustomAndResetDateRange = function (startDate, endDate) {
          fieldVm.timeFrame = ''
          fieldVm.customDateObj = _.findWhere(fieldVm.timeFrames, { name: 'CustomDateRange' }) || _.findWhere(fieldVm.timeFrames, { name: 'Custom Date Range' })
          fieldVm.customDateObj.dateRange.startDate = startDate || ''
          fieldVm.customDateObj.dateRange.endDate = endDate || ''
          fieldVm.isCustomDateRange = true

          var dateRange = {
            dateType: 'custom',
            startDate: startDate || '',
            endDate: endDate || ''
          }

          fieldVm.calendarSpecificDateRange = dateRange
        }

        fieldVm.$onInit = function () {
          if (timeFrameProperty.timeFrame === null || (timeFrameProperty.timeFrame && timeFrameProperty.timeFrames === null)) {
            getDateRangeByWizardId()
          } else {
            setTimeframeListAndSelection()
          }
        }

        function setTimeframeListAndSelection () {
          fieldVm.timeFrames = timeFrameProperty.timeFrames
          fieldVm.timeFrame = timeFrameProperty.timeFrame
          fieldVm.isToDate = timeFrameProperty.isToDate
        }

        function getDateRangeByWizardId () {
          // No selections were made, and new wizard
          if (timeFrameProperty.timeFrames === null) {
            widgetTypeApi.get({
              widgetTypeId: wizardContainerService.activeWizard.current.id,
              actionName: 'timeframes'
            })
              // success
              .$promise.then(function (data) {
                timeFrameProperty.timeFrames = addDateRangesToTimeframeList(data.response.timeFrames)
                fieldVm.customDateObj = _.findWhere(timeFrameProperty.timeFrames, { name: 'CustomDateRange' }) || _.findWhere(fieldVm.timeFrames, { name: 'Custom Date Range' })
                // If selected
                if (timeFrameProperty.timeFrame) {
                  if (timeFrameProperty.timeFrame.isCustom) {
                    var customObjInList = _.findWhere(timeFrameProperty.timeFrames, { id: timeFrameProperty.timeFrame.id })
                    customObjInList.dateRange = angular.copy(timeFrameProperty.timeFrame.dateRange)
                    customObjInList.dateRange.startDate = moment(customObjInList.dateRange.startDate).format(dateFormat)
                    customObjInList.dateRange.endDate = moment(customObjInList.dateRange.endDate).format(dateFormat)
                    customObjInList.name = angular.copy(timeFrameProperty.timeFrame.name)
                    timeFrameProperty.timeFrame = customObjInList

                    fieldVm.isCustomDateRange = true
                    fieldVm.firstCustomLoad = true
                  } else {
                    timeFrameProperty.timeFrame = _.findWhere(timeFrameProperty.timeFrames, { id: timeFrameProperty.timeFrame.id })
                    fieldVm.isCustomDateRange = false
                  }
                }

                setTimeframeListAndSelection()
              }, function () { })
          } else {
            fieldVm.timeFrames = timeFrameProperty.timeFrames
          }
        }

        fieldVm.openCalendar = function () {
          // if it is the first load  of the calendar, open it and set first load flag to false
          if (fieldVm.firstCustomLoad) { fieldVm.firstCustomLoad = false }
          fieldVm.hideCustomCalendar = false
        }

        function addDateRangesToTimeframeList (timeFrames) {
          _.each(timeFrames, function (timeFrame) {
            if (timeFrame.name === 'Custom Date Range') {
              timeFrame.dateRange = { startDate: '', endDate: '' }
              timeFrame.dateRange.dateType = 'custom'
            } else {
              timeFrame.dateRange = { dateType: 'preset' }
            }
          })

          return timeFrames
        }

        fieldVm.changeisToDate = function () {
          fieldVm.hideCustomCalendar = false
          if (fieldVm.isToDate) {
            fieldVm.endDateLabel = 'To Date'
            if (!fieldVm.isCustomDateRange || isDateRangeEmpty()) {
              fieldVm.setCustomAndResetDateRange('', fieldVm.customDateObj.dateRange.endDate)
            } else {
              fieldVm.customDateObj.dateRange.endDate = moment().format(dateFormat)
            }
            fieldVm.checkDateRangeValidity(fieldVm.customDateObj.dateRange.startDate, fieldVm.customDateObj.dateRange.endDate)
          }
          resetDateRangeSelection()
        }

        fieldVm.fieldFocus = function () {
          if (!fieldVm.isCustomDateRange || isDateRangeEmpty()
          ) {
            fieldVm.setCustomAndResetDateRange()
          }
        }

        function isDateRangeEmpty () {
          return fieldVm.customDateObj.dateRange.startDate === '' && fieldVm.customDateObj.dateRange.endDate === ''
        }

        function resetDateRangeSelection () {
          var dateRange = {
            dateType: 'custom',
            startDate: fieldVm.customDateObj.dateRange.startDate,
            endDate: fieldVm.customDateObj.dateRange.endDate
          }
          timeFrameProperty.reset()
          fieldVm.calendarSpecificDateRange = dateRange
          wizardFooterService.nextShow = false
        }

        fieldVm.checkDateRangeValidity = function (startDate, endDate) {
          fieldVm.dateErrorMessage = timeFrameProperty.checkDateRangeValidity(startDate, endDate)
        }

        fieldVm.resetDateIfOutOfRange = function (date) {
          if (moment(date, dateFormat).isBefore(moment('01/01/2012').format(dateFormat))) {
            fieldVm.customDateObj.dateRange.startDate = moment('01/01/2012').format(dateFormat)
            fieldVm.dateErrorMessage = null
          }
        }

        fieldVm.applyTimeframe = function () {
          fieldVm.isToDate = angular.copy(fieldVm.isToDate)
          fieldVm.timeFrames = angular.copy(fieldVm.timeFrames)
          var timeframeSelectedId = (fieldVm.timeFrame) ? fieldVm.timeFrame.id : null
          fieldVm.timeFrame = _.findWhere(fieldVm.timeFrames, { id: timeframeSelectedId })
          saveTimeframesToService()
          fieldVm.hideCustomCalendar = true
        }

        function saveTimeframesToService () {
          timeFrameProperty.timeFrames = fieldVm.timeFrames
          timeFrameProperty.timeFrame = fieldVm.timeFrame
          timeFrameProperty.isToDate = fieldVm.isToDate
          fieldVm.hideCustomCalendar = true
          timeFrameProperty.isValidTimeFrameSelection = true
        }

        fieldVm.cancelCustomSelection = function () {
          fieldVm.hideCustomCalendar = true
        }

        fieldVm.applyIsDisabled = function () {
          return Boolean(!fieldVm.timeFrame ||
            fieldVm.dateErrorMessage ||
            !fieldVm.timeFrame.dateRange.startDate ||
            !fieldVm.timeFrame.dateRange.endDate)
        }
      }
    ]
  })
