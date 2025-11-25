'use strict'

angular.module('radialsContainerModule.directive', [
  'radialsContainerModule.controller'
]).directive('radialsContainer', [function () {
  return {
    restrict: 'A',
    require: '?ngModel',
    scope: {
      'widgetId': '@',
      'radialId': '@',
      'widgetData': '=',
      'widgetDetail': '=',
      'dashboardType': '@',
      'widgetPeergroup': '='
    },
    templateUrl: 'components/widget/chart/radial/radials-container.html',
    controller: 'RadialContainerController',
    controllerAs: 'vm',
    bindToController: true
  }
}])
