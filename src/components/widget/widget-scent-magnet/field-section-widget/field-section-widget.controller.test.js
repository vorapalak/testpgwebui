describe('fieldSectionWidgetController', function () {
  var controller,
    vm,
    spyObj,
    onChange

  beforeEach(module('fieldSectionWidget.controller.module'))
  beforeEach(inject(function ($controller) {
    controller = $controller
    spyObj = jasmine.createSpy
    onChange = spyObj()
  }))
  describe('the change should be call event onChange', function () {
    const selected = {id: 0, name: 'mock'}
    beforeEach(function () {
      setController()
      vm.selected = selected
      vm.change()
    })
    it('the on onChange should be call with selected parameter', function () {
      expect(onChange).toHaveBeenCalledWith({selected: selected})
    })
  })
  function setController () {
    var bindings = {
      onChange: onChange
    }
    vm = controller('fieldSectionWidgetController', {
    }, bindings)
  }
  beforeEach(function () {})
})
