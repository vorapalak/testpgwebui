'use strict'

angular.module('fields.timeFrame.component', [])
  .component('fieldsTimeFrame', {
    templateUrl: 'components/widget-create/fields/time-frame/time-frame.html',
    controller: [
      '$scope',
      'globalMessagesService',
      'timeFrameProperty',
      'widgetTypeApi',
      'wizardContainerService',
      '_',
      function (scope, messages, timeFrameProperty, widgetTypeApi, wizardContainer, _) {
        var ctrl = this

        function getTimeFrame () {
          return timeFrameProperty.timeFrame
            ? _.findWhere(timeFrameProperty.timeFrames, { id: timeFrameProperty.timeFrame.id })
            : _.findWhere(timeFrameProperty.timeFrames, { name: 'Last Month' })
        }

        function validate () {
          return timeFrameProperty.timeFrame && timeFrameProperty.timeFrames
        }

        function restore () {
          scope.timeFrames = timeFrameProperty.timeFrames
          scope.timeFrame = getTimeFrame()
        }

        ctrl.change = function () {
          timeFrameProperty.timeFrame = scope.timeFrame

          console.log(JSON.stringify(timeFrameProperty.timeFrame))
        }

        ctrl.$onInit = function () {
          if (validate()) {
            restore()
          } else {
            widgetTypeApi.get({
              widgetTypeId: wizardContainer.activeWizard.current.id,
              actionName: 'TimeFrames'
            }).$promise.then(
              function (result) {
                timeFrameProperty.timeFrames = result.response.timeFrames

                timeFrameProperty.timeFrames.forEach(function (timeFrame) {
                  timeFrame.dateRange = { dateType: 'preset' }
                })

                scope.timeFrames = timeFrameProperty.timeFrames
                scope.timeFrame = getTimeFrame()

                ctrl.change()
              },
              function (reason) {
                messages.addMessage('An error occured while retrieving time frames. Please try again.', JSON.stringify(reason))
              })
          }
        }
      }
    ]
  })
