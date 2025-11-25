'use strict'

angular.module('radialModule.directive', [
  'radialModule.controller'
]).directive('radial', [function ($interpolate) {
  return {
    restrict: 'A',
    scope: {
      'radialId': '=',
      'radialName': '=',
      'radialCategory': '=',
      'radialCategoryId': '@',
      'dashboardType': '@',
      'widgetPeergroup': '='
    },
    templateUrl: 'components/widget/chart/radial/radial.html',
    controller: 'RadialController',
    controllerAs: 'vm',
    bindToController: true
  }
}])
