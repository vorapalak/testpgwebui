'use strict'

angular.module('screens.dateTimeFrame.component', [])
  .component('screensDateTimeFrame', {
    templateUrl: 'components/widget-create/screens/date-time-frame/date-time-frame.html',
    controller: [
      'wizardFooterService',
      function (footer) {
        var ctrl = this

        ctrl.$onInit = function () {
          footer.nextShow = true
        }
      }]
  })
