'use strict'

describe('screens.surveyItemGroup.component', function () {
  var $componentController
  var ctrl
  var scope
  var surveyItemGroupProperty = { surveyItemGroupId: null }
  var footer = { nextShow: null }

  beforeEach(module('screens.surveyItemGroup.component'))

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
      surveyItemGroupProperty.surveyItemGroupId = {}
      scope.$digest()

      expect(surveyItemGroupProperty.surveyItemGroupId).toBeTruthy()
      expect(footer.nextShow).toBe(true)
    })
  })

  describe('when the field survey item group is falsy', function () {
    it('the footer next button should be disabled', function () {
      surveyItemGroupProperty.surveyItemGroupId = null
      scope.$digest()

      expect(surveyItemGroupProperty.surveyItemGroupId).toBeFalsy()
      expect(footer.nextShow).toBe(false)
    })
  })

  function initialize () {
    var injections = {
      $scope: scope,
      surveyItemGroupProperty: surveyItemGroupProperty,
      wizardFooterService: footer
    }

    var bindings = {}

    ctrl = $componentController('screensSurveyItemGroup', injections, bindings)
  }
})
