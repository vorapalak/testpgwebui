angular.module('fieldMetricModule.directive', [
  'fieldMetricModule.controller'
]).directive('fieldMetric', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-metric/field-metric.html',
    scope: true,
    controller: 'FieldMetricController',
    controllerAs: 'fieldVm',
    bindToController: true
  }
}])
