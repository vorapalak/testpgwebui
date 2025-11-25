describe('fieldDateMaskDirective', function () {
  var scope, compile, template, element
  beforeEach(module('fieldDateMask.directive'))
  beforeEach(inject(function ($rootScope, $compile) {
    scope = $rootScope.$new()
    compile = $compile
  }))

  describe('Directive()', function () {
    beforeEach(function () {
      scope.model = '10292016'
      template =
        '<input ' +
        'ng-model="model" ' +
        'field-date-mask="mm/dd/yyyy" ' +
        'field-date-placeholder="MM/DD/YYYY" ' +
        'field-date-mask>' +
        '</input>'
      element = compile(template)(scope)
      scope.$digest()
    })

    it('the input text should be with mask', function () {
      expect(element.val()).toEqual('10/29/2016')
    })
  })
})
