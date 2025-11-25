'use strict'

angular.module('fieldBenchmarkModule.directive', [
  'fieldBenchmarkModule.controller'
]).directive('fieldBenchmark', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-benchmark/field-benchmark.html',
    controller: 'fieldBenchmarkController',
    controllerAs: 'fieldVm',
    bindToController: true
  }
}])
