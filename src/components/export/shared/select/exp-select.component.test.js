describe('exp-select', function () {
  var ctrl, $componentController, $attrs

  beforeEach(module('export.shared.select'))
  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  describe('constructor ()', function () {
    scenario('expStyle', '', 'form-control')
    scenario('expStyle', 'any-class', 'any-class')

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

  describe('expression()', function () {
    describe('given expText is "test"', function () {
      const expectedReturn = 'obj.test for obj in $ctrl.expList'
      beforeEach(function () {
        ctrl = controller({expText: 'test'})
      })

      it('should return ' + expectedReturn, function () {
        expect(ctrl.expression()).toEqual(expectedReturn)
      })
    })

    describe('given nothing to component', function () {
      const expectedReturn = 'obj in $ctrl.expList track by obj.id'
      beforeEach(function () {
        ctrl = controller({expText: '', expValue: 'id'})
      })

      it('should return ' + expectedReturn, function () {
        expect(ctrl.expression()).toEqual(expectedReturn)
      })
    })
  })

  describe('isRequired ()', function () {
    describe('given expRequired to component ', function () {
      beforeEach(function () {
        ctrl = controller({expStyle: ''}, {$attrs: {expRequired: ''}})
      })

      it('should return true', function () {
        expect(ctrl.isRequired()).toEqual(true)
      })
    })

    describe('given nothing to component', function () {
      beforeEach(function () {
        ctrl = controller({expStyle: ''}, {$attrs: {}})
      })

      it('should return false', function () {
        expect(ctrl.isRequired()).toEqual(false)
      })
    })
  })

  describe('createSelectClass ()', function () {
    describe('given expStyle is ""', function () {
      beforeEach(function () {
        ctrl = controller({expStyle: ''})
      })

      it('should return {"form-control": true}', function () {
        expect(ctrl.createSelectClass()).toEqual({'form-control': true})
      })
    })

    describe('given expStyle is "form-control"', function () {
      beforeEach(function () {
        ctrl = controller({expStyle: 'any-class'})
      })

      it('should return {"form-control": true}', function () {
        expect(ctrl.createSelectClass()).toEqual({'any-class': true})
      })
    })
  })

  function controller (bindings, obj) {
    return $componentController('expSelect', obj || {$attrs: $attrs}, bindings)
  }
})
