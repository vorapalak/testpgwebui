describe('expTimeframeAfter', function () {
  var scope, template, validator, compile

  beforeEach(module('export.shared.timeframe.after.directive'))

  beforeEach(module(function ($provide) {
    validator = jasmine.createSpyObj('expTimeframeAfterValidator', ['create'])
    $provide.value('expTimeframeAfterValidator', validator)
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
      scope.value = {test: 1}

      template =
        '<form name="form">' +
          '<input name="field" type="hidden" ' +
            'ng-model="model" ' +
            'exp-timeframe-after="{{value}}">' +
        '</form>'

      compile(template)(scope)
      scope.$digest()
    })

    it('should create validator', function () {
      expect(scope.form.field.$validators.expTimeframeAfter).toBe(validatorFnStub)
      expect(getterFn()).toEqual(scope.value)
    })

    describe('and exp-timeframe-after value changes', function () {
      beforeEach(function () {
        scope.value = {test: 2}
        scope.$digest()
      })

      it('should observe and update value when timeframeAfter attr changes',
        function () {
          expect(getterFn()).toEqual(scope.value)
        })
    })
  })
})
