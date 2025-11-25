'use strict'

angular.module('screens.dateCalendar.component', ['wizardFooterModule'])
  .component('screensDateCalendar', {
    templateUrl: './components/widget-create/screens/date-calendar/date-calendar.html',
    controllerAs: 'screenVm',
    controller: [
      '$scope',
      'timeFrameProperty',
      'wizardFooterService',
      function ($scope,
      timeFrameProperty,
      wizardFooterService) {
        wizardFooterService.nextShow = false
        var screenVm = this

      // Logic to show or hide Next button part 1
        screenVm.timeFrameProperty = timeFrameProperty
        $scope.$watch('screenVm.timeFrameProperty', function (newValue) {
          showHideNextButton()
        }, true)

      // Logic to show or hide Next button part 2
        function showHideNextButton () {
          var show = false

          if (timeFrameProperty.timeFrame && timeFrameProperty.timeFrame.dateRange.dateType === 'custom') {
            var startDate = timeFrameProperty.timeFrame.dateRange.startDate
            var endDate = timeFrameProperty.timeFrame.dateRange.endDate
            show = timeFrameProperty.checkDateRangeValidity(startDate, endDate) === null
          } else if (timeFrameProperty.timeFrame) {
            show = true
          }

          wizardFooterService.nextShow = show
        }
      }
    ]
  })
