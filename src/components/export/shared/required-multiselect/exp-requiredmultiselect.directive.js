angular.module('export.shared.requiredMultiSelect.directive', [
  'export.shared.requiredMultiSelect.validator'
])
.directive('expRequiredMultiSelect', [
  'requiredMultiSelectValidator',
  function (requiredMultiSelectValidator) {
    return {
      require: 'ngModel',
      link: function (scope, element, attrs, ngModel) {
        ngModel.$validators.expRequiredMultiSelect = requiredMultiSelectValidator.create()
      }
    }
  }
])
