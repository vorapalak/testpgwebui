'use strict'

angular.module('fields.metric.component', ['utilityModule.metrics'])
  .component('fieldsMetric', {
    templateUrl: 'components/widget-create/fields/metric/metric.html',
    controller: [
      '$scope',
      'metricProperty',
      'metrics',
      'surveyItemGroupProperty',
      'surveyItemProperty',
      'globalMessagesService',
      'metricApi',
      '_',
      function (scope, metricProperty, metricsUtility, surveyItemGroupProperty, surveyItemProperty, messages, metricApi, _) {
        var ctrl = this

        ctrl.change = function () {
          metricProperty.metric = scope.metric

          console.log(JSON.stringify(metricProperty.metric))
        }

        function validate () {
          return metricProperty.metric &&
            metricProperty.metrics &&
            metricProperty.surveyItemGroupId === surveyItemGroupProperty.surveyItemGroupId &&
            metricProperty.serviceId === surveyItemGroupProperty.serviceId
        }

        function getSurveyItems () {
          const pressGaney = 1
          const cahps = 2
          const pressGaneyAndCahps = 3

          if (surveyItemGroupProperty.surveyItemGroupId === pressGaneyAndCahps) {
            return surveyItemProperty.surveyItemList.pressGaneySurveyItems.concat(surveyItemProperty.surveyItemList.cahpsSurveyItems)
          } else if (surveyItemGroupProperty.surveyItemGroupId === pressGaney) {
            return surveyItemProperty.surveyItemList.pressGaneySurveyItems
          } else if (surveyItemGroupProperty.surveyItemGroupId === cahps) {
            return surveyItemProperty.surveyItemList.cahpsSurveyItems
          } else {
            return null
          }
        }

        function getSurveyItemTypeIds () {
          var surveyItems = getSurveyItems()

          return _.chain(surveyItems)
            .pluck('surveyItems')
            .flatten()
            .pluck('surveyItemTypeId')
            .uniq()
            .value()
        }

        ctrl.$onInit = function () {
          if (validate()) {
            scope.metrics = metricProperty.metrics
            scope.metric = metricProperty.metric
          } else {
            var surveyItemTypeIds = getSurveyItemTypeIds()

            metricApi.get({
              surveyItemTypeIds: surveyItemTypeIds
            }).$promise.then(
              function (result) {
                metricProperty.surveyItemGroupId = surveyItemGroupProperty.surveyItemGroupId
                metricProperty.serviceId = surveyItemGroupProperty.serviceId
                metricProperty.metrics = _.reject(result.response, metricsUtility.isRank)

                scope.metrics = metricProperty.metrics
                scope.metric = metricProperty.getMetric()

                ctrl.change()
              },
              function (reason) {
                messages.addMessage('An error occured while retrieving metric types. Please try again.', JSON.stringify(reason))
              })
          }
        }
      }]
  })
