describe('requiredMultiSelectValidator', function () {
  var target

  beforeEach(module('export.shared.requiredMultiSelect.validator'))
  beforeEach(inject(function (requiredMultiSelectValidator) {
    target = requiredMultiSelectValidator
  }))

  describe('create()', function () {
    describe('$validator', function () {
      validateScenario(null, false)
      validateScenario([], false)
      validateScenario([
        { id: 1, label: 'text', selected: true },
        { id: 2, label: 'text', selected: false }], true)
      validateScenario([
        { id: 1, label: 'text', selected: true },
        { id: 2, label: 'text', selected: true }], true)
      validateScenario([
        { id: 1, label: 'text', selected: false },
        { id: 2, label: 'text', selected: false }], false)
      function validateScenario (viewValue, expected) {
        it('validation ' + toJson(viewValue) + ' should return ' + expected, function () {
          var validator = target.create()
          var result = validator(null, viewValue)
          expect(result).toBe(expected)
        })
      }
    })
  })

  function toJson (value) {
    return JSON.stringify(value)
  }
})
