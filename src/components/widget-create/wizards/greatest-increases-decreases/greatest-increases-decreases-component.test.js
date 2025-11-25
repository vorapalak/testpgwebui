'use strict'

describe('wizards.greatestIncreasesDecreases.component', function () {
  var ctrl
  var $componentController
  var scope
  var wizard

  beforeEach(module('wizards.greatestIncreasesDecreases.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    wizard = jasmine.createSpyObj('wizardsGreatestIncreasesDecreasesService', ['setActiveScreen'])

    initialize()

    ctrl.$onInit()
  })

  describe('when the component initializes', function () {
    it('should activate the first screen', function () {
      expect(wizard.setActiveScreen).toHaveBeenCalledWith(0)
    })
  })

  describe('when the active wizard screen changes', function () {
    it('activeScreen on both ctrl and wizard should be equal', function () {
      wizard.activeScreen = 'first'
      scope.$digest()
      expect(ctrl.activeScreen).toBe(wizard.activeScreen)
    })
  })

  function initialize () {
    var injections = {
      $scope: scope,
      wizardsGreatestIncreasesDecreasesService: wizard
    }

    var bindings = {}

    ctrl = $componentController('wizardsGreatestIncreasesDecreases', injections, bindings)
  }
})
