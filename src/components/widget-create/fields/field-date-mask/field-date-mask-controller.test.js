describe('fieldDateMaskController', function () {
  var scope, element, $controller

  beforeEach(module('fieldDateMask.controller'))
  beforeEach(inject(function (_$controller_, $rootScope) {
    $controller = _$controller_
    scope = $rootScope.$new()
  }))

  describe('controller(..)', function () {
    beforeEach(function () {
      scope.fieldDatePlaceholder = 'MM/DD/YYYY'
      scope.fieldDateMask = 'mm/dd/yyyy'
      element = jasmine.createSpyObj('element', ['inputmask'])
      $controller('fieldDateMaskController', {
        $scope: scope,
        $element: element
      })
    })
    it('should verify if inputmask to have been called', function () {
      expect(element.inputmask)
      .toHaveBeenCalledWith(
        scope.fieldDateMask, { 'placeholder': scope.fieldDatePlaceholder })
    })
  })
})
