'use strict'

angular.module('pxRadialScentModule.directive', [
  'pxRadialScentModule.controller'
]).directive('pxRadialScent', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/patient-experience-radial-scent/patient-experience-radial-scent.html',
    scope: {
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'PxRadialScentController',
    controllerAs: 'vm',
    bindToController: true
  }
}])

