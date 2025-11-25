'use strict'

angular.module('chartUnitPerformancePxModule.directive', [
  'chartUnitPerformancePxModule.controller'
])
  .directive('chartUnitPerformancePx', [function () {
    return {
      restrict: 'A',
      controller: 'UnitPerformancePxController',
      scope: {
        widgetId: '@'
      },
      templateUrl: 'components/widget/chart/chart-unit-performance-px/chart-unit-performance-px.html',
      controllerAs: 'vm',
      bindToController: true,
      link: function (scope, elem, attrs) {
        var widgetId = attrs.widgetId
        angular.element(document.getElementById('chart')).attr('id', 'chart' + widgetId)
      }
    }
  }])
