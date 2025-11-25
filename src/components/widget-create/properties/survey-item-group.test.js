'use strict'

describe('properties.surveyItemGroup', function () {
  var property
  var _

  beforeEach(module('properties.surveyItemGroup'))

  beforeEach(module(function ($provide) {
    _ = jasmine.createSpyObj('_', ['findWhere'])
    $provide.value('_', _)
  }))

  beforeEach(inject(function ($injector) {
    property = $injector.get('surveyItemGroupProperty')
  }))

  it('reset should nullify attributes', function () {
    property.serviceId = 12
    property.surveyItemGroupId = 1

    property.reset()

    expect(property.serviceId).toBeNull()
    expect(property.surveyItemGroupId).toBeNull()
  })

  it('value finds the array element where the id equals the survey item group id', function () {
    var surveyItemGroups = [
      { id: 1, label: 'Press Ganey' },
      { id: 2, label: 'CAHPS' },
      { id: 3, label: 'Press Ganey and CAHPS' }
    ]
    property.surveyItemGroupId = 3

    property.value()

    expect(_.findWhere).toHaveBeenCalledWith(surveyItemGroups, { id: property.surveyItemGroupId })
  })

  describe('when Press Ganey is checked and CAHPS is not checked', function () {
    it('setSurveyItemGroupId sets the value to 1', function () {
      var pressGaneyChecked = true
      var cahpsChecked = false

      property.setSurveyItemGroupId(pressGaneyChecked, cahpsChecked)

      expect(property.surveyItemGroupId).toBe(1)
    })
  })

  describe('when Press Ganey is not checked and CAHPS is checked', function () {
    it('setSurveyItemGroupId sets the value to 2', function () {
      var pressGaneyChecked = false
      var cahpsChecked = true

      property.setSurveyItemGroupId(pressGaneyChecked, cahpsChecked)

      expect(property.surveyItemGroupId).toBe(2)
    })
  })

  describe('when both Press Ganey and CAHPS are checked', function () {
    it('setSurveyItemGroupId sets the value to 3', function () {
      var pressGaneyChecked = true
      var cahpsChecked = true

      property.setSurveyItemGroupId(pressGaneyChecked, cahpsChecked)

      expect(property.surveyItemGroupId).toBe(3)
    })
  })

  describe('when neither Press Ganey nor CAHPS are checked', function () {
    it('setSurveyItemGroupId sets the value to null', function () {
      var pressGaneyChecked = false
      var cahpsChecked = false

      property.setSurveyItemGroupId(pressGaneyChecked, cahpsChecked)

      expect(property.surveyItemGroupId).toBeNull()
    })
  })
})
