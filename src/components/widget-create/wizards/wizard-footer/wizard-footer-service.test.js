describe('wizard footer service', function () {
  var wizardFooterService

  beforeEach(module('wizardFooterModule.service'))

  beforeEach(module(function ($provide) {
    $provide.value('$sessionStorage', {})
  }))

  beforeEach(inject(function ($injector) {
    wizardFooterService = $injector.get('wizardFooterService')
  }))

  it('createShow, by default, should be true', function () {
    var expectedValue = true
    expect(wizardFooterService.createShow).toBe(expectedValue)
  })
  it('nextShow, by default, should be true', function () {
    var expectedValue = true
    expect(wizardFooterService.nextShow).toBe(expectedValue)
  })
})
