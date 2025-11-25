describe('expTimeframeQuartersValidator', function () {
    var target

    beforeEach(module('export.shared.timeframe.quarters.validator'))
    beforeEach(inject(function (expTimeframeQuartersValidator) {
        target = expTimeframeQuartersValidator
    }));

    describe('create(valueGetter)', function () {
        describe('$validator', function () {
            validateScenario(null, null, false);
            validateScenario(null, { year: 2016, quarter: 1 }, false);
            validateScenario({ year: 2016, quarter: 1 }, null, false);
            validateScenario({ year: 2016, quarter: 2 }, { year: 2015, quarter: 1 }, true);
            validateScenario({ year: 2016, quarter: 2 }, { year: 2016, quarter: 1 }, true);
            validateScenario({ year: 2016, quarter: 1 }, { year: 2016, quarter: 1 }, true);
            validateScenario({ year: 2016, quarter: 1 }, { year: 2016, quarter: 2 }, true);
            validateScenario({ year: 2016, quarter: 1 }, { year: 2017, quarter: 1 }, true);

            function validateScenario(afterValue, viewValue, expected) {
                describe('after is ' + toJson(afterValue) + ' and viewValue is ' +
                    toJson(viewValue), function () {
                        it('validation should return ' + expected, function () {
                            var validator = target.create(function () { return afterValue });
                            var result = validator(null, viewValue);
                            expect(result).toBe(expected);
                        })
                    })
            }
        })
    })

    function toJson(value) {
        return JSON.stringify(value);
    }
})