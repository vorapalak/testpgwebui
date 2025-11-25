describe('expButton', function () {
  var ctrl, $componentController

  beforeEach(module('export.shared.button'))

  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('constructor ()', function () {
    scenario('expType', undefined, 'button')
    scenario('expType', 'submit', 'submit')
    scenario('expStyle', undefined, 'default')
    scenario('expStyle', 'link', 'link')

    function scenario (key, value, expected) {
      describe('given ' + key + ' is ' + value, function () {
        beforeEach(function () {
          var bindings = {}
          bindings[key] = value
          ctrl = controller(bindings)
        })

        it('should set ' + key + ' to ' + expected, function () {
          expect(ctrl[key]).toBe(expected)
        })
      })
    }
  })

  describe('styleClass ()', function () {
    describe('given expStyle is "primary"', function () {
      beforeEach(function () {
        ctrl = controller({expStyle: 'primary'})
      })

      it('should return {"btn-primary": true}', function () {
        expect(ctrl.styleClass()).toEqual({'btn-primary': true})
      })
    })
  })

  function controller (bindings) {
    return $componentController('expButton', {}, bindings)
  }
})
