'use strict'

describe('wizards.greatestIncreasesDecreases.service', function () {
  var wizard

  beforeEach(module('wizards.greatestIncreasesDecreases.service'))

  beforeEach(inject(function ($injector) {
    wizard = $injector.get('wizardsGreatestIncreasesDecreasesService')
  }))

  it('should activate screen-name first', function () {
    wizard.setActiveScreen(0)
    expect(wizard.activeScreen).toBe('screen-name')
  })

  it('should activate screens-survey-item-group second', function () {
    wizard.setActiveScreen(1)
    expect(wizard.activeScreen).toBe('screens-survey-item-group')
  })

  it('should activate screens-date-time-frame third', function () {
    wizard.setActiveScreen(2)
    expect(wizard.activeScreen).toBe('screens-date-time-frame')
  })

  it('next should go forward from first to second screen', function () {
    wizard.setActiveScreen(0)
    wizard.next()
    expect(wizard.activeScreen).toBe(wizard.screens[1])
  })

  it('previous should go backward from second to first screen', function () {
    wizard.setActiveScreen(1)
    wizard.previous()
    expect(wizard.activeScreen).toBe(wizard.screens[0])
  })

  it('resetScreen should return to first screen', function () {
    wizard.setActiveScreen(1)
    wizard.resetScreen()
    expect(wizard.activeScreen).toBe(wizard.screens[0])
  })
})
