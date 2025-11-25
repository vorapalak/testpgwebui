angular.module('export.shared.timeframe.quarters.validator', [
]).factory('expTimeframeQuartersValidator', [
    function () {
        return {
            create: function (valueGetter) {
                return function (modelValue, viewValue) {
                    var afterValue = valueGetter();

                    if (!afterValue || !viewValue) {
                        return false;
                    }

                    var numberOfQuarters = (viewValue.quarter - 3) + (4 - afterValue.quarter) + 4 * (viewValue.year - afterValue.year);

                    if (numberOfQuarters <= 12) {
                        return true
                    }

                    return false;
                }
            }
        }
    }
])