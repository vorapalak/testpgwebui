describe('expTimeframe', function () {
  var scope,
    controller,
    $componentController

  beforeEach(module('export.shared.timeframe.component'))
  beforeEach(module('templatesModule'))

  beforeEach(inject(function (_$componentController_, _$rootScope_) {
    scope = _$rootScope_.$new()
    $componentController = _$componentController_
  }))

  describe('quarterChanged()', function () {
    var ngModelSpy

    beforeEach(function () {
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate'])
      controller = createController({scope: scope}, {})
      controller.ngModel = ngModelSpy
    })

    it('should validate model', function () {
      controller.quarterChanged()
      expect(ngModelSpy.$validate).toHaveBeenCalled()
    })
  })

  describe('yearChanged(year, resetQuarter)', function () {
    var year = 2015
    var q1 = {id: 1}
    var q2 = {id: 2}
    var q3 = {id: 3}
    var t2016 = { year: 2016, quarters: [q1] }
    var t2015 = { year: 2015, quarters: [q2, q3] }
    var ngModelSpy

    beforeEach(function () {
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate', '$modelValue', '$render'])
      controller = createController({scope: scope}, {})
      controller.selected = {
        quarter: 3,
        year: 2015
      }
      controller.timeframe = [t2015, t2016]
      controller.ngModel = ngModelSpy
      controller.yearChanged(year)
    })

    it('should filter quarters by year', function () {
      expect(controller.yearQuarters).toEqual(t2015.quarters)
    })

    it('should select the most recent available quarter', function () {
      expect(controller.selected.quarter).toEqual(q3.id)
    })

    it('should change the year and reset the quarter if true', function () {
      controller.yearChanged(2016, true)
      expect(controller.ngModel.$modelValue.quarter).toBe(q1.id)
    })

    it('should change the year and not reset the quarter if false', function () {
      controller.yearChanged(2016, false)
      expect(controller.selected.quarter).toBe(q3.id)
    })
  })

  describe('timeframe changed', function () {
    var q1 = {id: 1}
    var q2 = {id: 2}
    var q3 = {id: 3}
    var t2016 = { year: 2016, quarters: [q1] }
    var t2015 = { year: 2015, quarters: [q2, q3] }
    var ngModelSpy

    beforeEach(function () {
      controller = createController({scope: scope}, {})
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate', '$modelValue', '$render'])
      controller.selected = {
        quarter: {},
        year: 2015
      }
      controller.ngModel = ngModelSpy
      controller.ngModel.$modelValue = controller.selected
      controller.timeframe = [t2015, t2016]
      scope.$apply()
    })
    it('should select the first available year', function () {
      expect(controller.selected.year).toEqual(controller.timeframe[0].year)
    })

    it('should call yearChanged function with selected year value'
    , function () {
      expect(controller.yearQuarters)
        .toBe(t2015.quarters)
    })
  })

  function createController (injections, bindings) {
    return $componentController('expTimeframe', injections, bindings)
  }
})
