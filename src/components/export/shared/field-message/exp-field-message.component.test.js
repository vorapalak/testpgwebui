describe('expFieldMessage', function () {
  const objContaining = jasmine.objectContaining

  let ctrl, $componentController

  beforeEach(module('export.shared.fieldMessage'))

  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('$onInit ()', function () {
    describe('when expType has been provided', function () {
      const expType = 'success'

      beforeEach(function () {
        ctrl = controller(null, {
          expType: expType
        })

        ctrl.$onInit()
      })

      it('should set className based on expType binding', function () {
        expect(ctrl.className).toEqual(objContaining({
          'has-success': true
        }))
      })
    })

    describe('when expType has NOT been provided', function () {
      beforeEach(function () {
        ctrl = controller()
        ctrl.$onInit()
      })

      it('should set className defaulting to error type', function () {
        expect(ctrl.className).toEqual(objContaining({
          'has-error': true
        }))
      })
    })
  })

  function controller () {
    return $componentController.apply(null,
      ['expFieldMessage'].concat(Array.prototype.slice.call(arguments, 0)))
  }
})
