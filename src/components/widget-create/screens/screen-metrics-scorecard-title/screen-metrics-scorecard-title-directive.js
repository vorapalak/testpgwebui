'use strict'

angular.module('screenMetricsScorecardTitleModule.directive', [
  'screenMetricsScorecardTitleModule.controller'
]).directive('screenMetricsScorecardTitle', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-metrics-scorecard-title/screen-metrics-scorecard-title.html',
    controller: 'screenMetricsScorecardTitleController',
    controllerAs: 'screenVm',
    bindToController: true
  }
}])
