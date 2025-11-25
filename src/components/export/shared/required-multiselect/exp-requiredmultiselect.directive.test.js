describe('requiredMultiSelect', function () {
  var scope, template, validator, compile

  beforeEach(module('export.shared.requiredMultiSelect.directive'))

  beforeEach(module(function ($provide) {
    validator = jasmine.createSpyObj('requiredMultiSelectValidator', ['create'])
    $provide.value('requiredMultiSelectValidator', validator)
  }))

  beforeEach(inject(function ($rootScope, $compile) {
    scope = $rootScope.$new()
    compile = $compile
  }))

  describe('link(..)', function () {
    var validatorFnStub = jasmine.createSpy().and.returnValue(true)

    beforeEach(function () {
      validator.create.and.returnValue(validatorFnStub)
      scope.model = [
      { id: 1, label: 'text', selected: true },
      { id: 2, label: 'text', selected: false }]

      template =
      '<form name="form">' +
        '<select ' +
          'name="field" ' +
          'ng-model="model" ' +
          'exp-required-multi-select>' +
        '</select>' +
      '</form>'

      compile(template)(scope)
      scope.$digest()
    })

    it('should create validator', function () {
      expect(scope.form.field.$validators.expRequiredMultiSelect).toBe(validatorFnStub)
    })
  })
})
