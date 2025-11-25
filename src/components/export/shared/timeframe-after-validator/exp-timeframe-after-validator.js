angular.module('export.shared.timeframe.after.validator', [])
.factory('expTimeframeAfterValidator', [
  function () {
    return {
      create: function (valueGetter) {
        return function (modelValue, viewValue) {
          var afterValue = valueGetter()

          if (!afterValue || !viewValue) return false
          if (viewValue.year > afterValue.year) return true

          return viewValue.year === afterValue.year &&
            viewValue.quarter >= afterValue.quarter
            
        }
        
      }
      
    }
  }
])
