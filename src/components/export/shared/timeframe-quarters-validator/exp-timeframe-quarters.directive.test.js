describe('expTimeframeQuarters', function () {
    var scope, template, validator, compile

    beforeEach(module('export.shared.timeframe.quarters.directive'))

    beforeEach(module(function ($provide) {
        validator = jasmine.createSpyObj('expTimeframeQuartersValidator', ['create'])
        $provide.value('expTimeframeQuartersValidator', validator)
    }))

    beforeEach(inject(function ($rootScope, $compile) {
        scope = $rootScope.$new()
        compile = $compile
    }))

    describe('link(..)', function () {
        var getterFn
        var validatorFnStub = jasmine.createSpy().and.returnValue(true)

        beforeEach(function () {
            validator.create.and.callFake(function (getter) {
                getterFn = getter
                return validatorFnStub
            })

            scope.model = {}
            scope.value = { test: 1 }

            template =
                '<form name="form">' +
                '<input name="field" type="hidden" ' +
                'ng-model="model" ' +
                'exp-timeframe-quarters="{{value}}">' +
                '</form>'

            compile(template)(scope)
            scope.$digest()
        })

        it('should create validator', function () {
            expect(scope.form.field.$validators.expTimeframeQuarters).toBe(validatorFnStub)
            expect(getterFn()).toEqual(scope.value)
        })

        describe('and exp-timeframe-quarters value changes', function () {
            beforeEach(function () {
                scope.value = { test: 2 }
                scope.$digest()
            })

            it('should observe and update value when timeframeQuarters attr changes',
                function () {
                    expect(getterFn()).toEqual(scope.value)
                })
        })
    })
})