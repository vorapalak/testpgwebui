describe('expValidation', function () {
  var ctrl, $componentController

  beforeEach(module('export.shared.validation'))
  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('displayError ()', function () {
    scenario(true, undefined, false)
    scenario(true, true, false)
    scenario(true, false, false)
    scenario(false, false, false)
    scenario(false, undefined, true)
    scenario(false, true, true)

    function scenario (isValid, expWhen, expected) {
      describe('given expFor field ' + (isValid ? 'is' : 'is NOT') + ' valid' +
      ' and expWhen is ' + expWhen, function () {
        beforeEach(function () {
          ctrl = $componentController('expValidation', null, {
            expFor: {$invalid: !isValid},
            expWhen: expWhen
          })
        })

        it('should return ' + expected, function () {
          expect(ctrl.displayError()).toBe(expected)
        })
      })
    }
  })
})
