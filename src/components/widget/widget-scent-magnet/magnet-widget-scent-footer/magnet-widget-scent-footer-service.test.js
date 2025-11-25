describe('service: magnetSoiFooterService', function () {
  var magnetSoiFooterService

  beforeEach(module('magnetSoiFooterModule.service'))

  beforeEach(inject(function (_magnetSoiFooterService_) {
    magnetSoiFooterService = _magnetSoiFooterService_
  }))

  it('magnetSoiFooterService/should reset selections', function () {
    expect(magnetSoiFooterService).toBeDefined()
    magnetSoiFooterService.resetSelection()
    expect(magnetSoiFooterService.submit).toBe(true)
    expect(magnetSoiFooterService.cancel).toBe(true)
  })
})
