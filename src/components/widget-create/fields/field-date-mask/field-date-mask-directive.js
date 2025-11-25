'use strict'

angular.module('fieldDateMask.directive', [
  'fieldDateMask.controller'
])
  .directive('fieldDateMask', [function () {
    return {
      restrict: 'A',
      controller: 'fieldDateMaskController',
      scope: {
        fieldDateMask: '@',
        fieldDatePlaceholder: '@'
      }
    }
  }])
