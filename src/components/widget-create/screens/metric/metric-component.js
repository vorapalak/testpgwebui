'use strict'

angular.module('screens.metric.component', [])
  .component('screensMetric', {
    templateUrl: 'components/widget-create/screens/metric/metric.html',
    controller: [
      '$scope',
      'metricProperty',
      'wizardFooterService',
      function (scope, metricProperty, footer) {
        var ctrl = this

        ctrl.metricProperty = metricProperty

        ctrl.$onInit = function () {
          scope.$watch('$ctrl.metricProperty', function () {
            footer.nextShow = !!ctrl.metricProperty.metric
          }, true)
        }
      }]
  })
