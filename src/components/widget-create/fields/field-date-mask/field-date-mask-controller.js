angular.module('fieldDateMask.controller', [])
  .controller('fieldDateMaskController', [
    '$scope',
    '$element',
    function (scope, element) {
      return element.inputmask(scope.fieldDateMask, { 'placeholder': scope.fieldDatePlaceholder })
    }])
