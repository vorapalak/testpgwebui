angular.module('export.shared.requiredMultiSelect.validator', [])
.factory('requiredMultiSelectValidator', [
  function () {
    return {
      create: function () {
        return function (modelValue, viewValue) {
          var model = viewValue
          if (model == null) return false
          if (!model.length) return false

          function isValid (model) {
            return model.some(function (item) {
              return item.selected
            })
          }

          return isValid(model)
        }
      }
    }
  }
])
