'use strict';

var dateInputModule = angular.module('dateInputModule', [])

dateInputModule.directive('dateInput', ['dateFilter', function(dateFilter) {
  return {
    restrict: 'A',
    require: 'ngModel',
    link: function(scope, elm, attrs, ngModelCtrl) {
      // Take modelValue, show it in viewValie
      ngModelCtrl.$formatters.push(function(modelValue) {
        return dateFilter(modelValue, attrs.dateFormat);
      });

      // Take viewValue, Save it in modelValue
      ngModelCtrl.$parsers.push(function(viewValue) {
        return new Date(viewValue);
      });
    },
  };
}]);