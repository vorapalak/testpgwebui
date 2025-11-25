'use strict'

describe('screens.dateTimeFrame.component', function () {
  var $componentController
  var ctrl
  var footer

  beforeEach(module('screens.dateTimeFrame.component'))

  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  beforeEach(function () {
    footer = { nextShow: null }

    initialize()

    ctrl.$onInit()
  })

  describe('when the screen is initialized', function () {
    it('the footer next button should be enabled', function () {
      expect(footer.nextShow).toBe(true)
    })
  })

  function initialize () {
    var injections = {
      wizardFooterService: footer
    }

    var bindings = {}

    ctrl = $componentController('screensDateTimeFrame', injections, bindings)
  }
})
