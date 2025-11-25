describe('expValidationMessage', function () {
  var ctrl, $componentController

  beforeEach(module('export.shared.validationMessage'))
  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('shouldDisplay ()', function () {
    scenario(undefined, true, true)
    scenario(undefined, false, true)
    scenario('field', true, false)
    scenario('field', false, true)

    function scenario (expFor, isValid, expected) {
      describe('given expFor is ' + expFor + ' and ' +
      (isValid ? 'is' : 'is NOT') + ' valid', function () {
        beforeEach(function () {
          ctrl = $componentController('expValidationMessage', null, {
            expFor: expFor
          })

          ctrl.validationCtrl = {
            expFor: {
              $error: (function () {
                var error = {}
                error[expFor] = !isValid
                return error
              })()
            }
          }
        })

        it('should return ' + expected, function () {
          expect(ctrl.shouldDisplay()).toBe(expected)
        })
      })
    }
  })
})
