angular.module('export.shared.timeframe.quarters.directive', [
    'export.shared.timeframe.quarters.validator'
]).directive('expTimeframeQuarters', [
    'expTimeframeQuartersValidator',
    function (expTimeframeQuartersValidator) {
        return {
            restrict: 'A',
            require: 'ngModel',
            link: function (scope, element, attrs, ngModel) {
                var timeframeQuarters = null;

                function updateTimeframeQuarters(value) {
                    timeframeQuarters = scope.$eval(value);
                    ngModel.$validate();
                }

                ngModel.$validators.expTimeframeQuarters = expTimeframeQuartersValidator.create(function () {
                    return timeframeQuarters;
                })

                attrs.$observe('expTimeframeQuarters', updateTimeframeQuarters);
            }
        }
    }
])
