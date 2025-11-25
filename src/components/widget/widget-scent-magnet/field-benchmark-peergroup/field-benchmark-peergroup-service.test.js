describe('service: benchmarkPeergroupService', function () {
  var benchmarkPeergroupService

  beforeEach(module('fieldBenchmarkPeergroupModule.service'))

  beforeEach(inject(function (_benchmarkPeergroupService_) {
    benchmarkPeergroupService = _benchmarkPeergroupService_
  }))

  it('benchmarkPeergroupService/should reset selections', function () {
    expect(benchmarkPeergroupService).toBeDefined()
    benchmarkPeergroupService.resetSelection()
    expect(benchmarkPeergroupService.benchmarkList).toBeNull()
    expect(benchmarkPeergroupService.benchmarkSelected).toBeNull()
    expect(benchmarkPeergroupService.widgetTypeId).toBeNull()
  })
})
