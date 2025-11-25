describe('service: serviceSelectionService', function () {
  var serviceSelectionService

  beforeEach(module('fieldServiceModule.service', function ($provide) {

  }))

  beforeEach(inject(function (_serviceSelectionService_) {
    serviceSelectionService = _serviceSelectionService_
  }))

  it('serviceSelectionService/should reset selections', function () {
    expect(serviceSelectionService).toBeDefined()
    serviceSelectionService.resetSelection()
    expect(serviceSelectionService.serviceList).toBeNull()
    expect(serviceSelectionService.serviceSelected).toBeNull()
  })
})
