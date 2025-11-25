'use strict'

angular.module('fieldBenchmarkPeergroupModule.directive', [
  'fieldBenchmarkPeergroupModule.controller'
]).directive('fieldBenchmarkPeergroup', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-benchmark-peergroup/field-benchmark-peergroup.html',
    scope: {
      'npsWidgetTypeId': '@',
      'widgetDetail': '=',
      'onChange': '&',
      'onReset': '&'
    },
    controller: 'fieldBenchmarkPeergroupController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

