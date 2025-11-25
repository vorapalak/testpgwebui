'use strict'

describe('screens.metric.component', function () {
  var $componentController
  var ctrl
  var scope
  var metricProperty = { metric: null }
  var footer = { nextShow: null }

  beforeEach(module('screens.metric.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    initialize()

    ctrl.$onInit()
  })

  describe('when the field survey item group is truthy', function () {
    it('the footer next button should be enabled', function () {
      metricProperty.metric = {}
      scope.$digest()

      expect(metricProperty.metric).toBeTruthy()
      expect(footer.nextShow).toBe(true)
    })
  })

  describe('when the field survey item group is falsy', function () {
    it('the footer next button should be disabled', function () {
      metricProperty.metric = null
      scope.$digest()

      expect(metricProperty.metric).toBeFalsy()
      expect(footer.nextShow).toBe(false)
    })
  })

  function initialize () {
    var injections = {
      $scope: scope,
      metricProperty: metricProperty,
      wizardFooterService: footer
    }

    var bindings = {}

    ctrl = $componentController('screensMetric', injections, bindings)
  }
})
