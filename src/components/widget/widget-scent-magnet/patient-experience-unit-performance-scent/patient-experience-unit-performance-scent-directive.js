'use strict'

angular.module('pxUnitPerfScentModule.directive', [
  'pxUnitPerfScentModule.controller'
]).directive('pxUnitPerfScent', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/patient-experience-unit-performance-scent/patient-experience-unit-performance-scent.html',
    scope: {
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '=',
      'component': '@'
    },
    controller: 'PxUnitPerfScentController',
    controllerAs: 'vm',
    bindToController: true
  }
}])
