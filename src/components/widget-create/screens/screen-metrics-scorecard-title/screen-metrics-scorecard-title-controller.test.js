describe('screenMetricsScorecardTitle controller', function () {
  var spyObj = jasmine.createSpyObj

  var wizardFooterService = spyObj('wizardFooterService', ['nextShow'])
  beforeEach(module('screenMetricsScorecardTitleModule.controller'))
  beforeEach(inject(function (_$controller_) {
    _$controller_('screenMetricsScorecardTitleController', {
      'wizardFooterService': wizardFooterService
    })
  }))
  describe('Initialize Controller', function () {
    it('the nextShow should be false', function () {
      expect(wizardFooterService.nextShow).toBe(false)
    })
  })
})
