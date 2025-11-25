angular.module('export.shared.timeframe.after.directive', [
  'export.shared.timeframe.after.validator'
]).directive('expTimeframeAfter', [
  'expTimeframeAfterValidator',
  function (expTimeframeAfterValidator) {
    return {
      restrict: 'A',
      require: 'ngModel',
      link: function (scope, element, attrs, ngModel) {
        var timeframeAfter = null

        function updateTimeframeAfter (value) {
          timeframeAfter = scope.$eval(value)
          ngModel.$validate()
        }

        ngModel.$validators.expTimeframeAfter =
          expTimeframeAfterValidator.create(function () {
            return timeframeAfter
          })

        attrs.$observe('expTimeframeAfter', updateTimeframeAfter)
      }
    }
  }
])
