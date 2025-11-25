describe('Radial Service', function () {
  beforeEach(module('radialModule.service'))

  it('should have radialService defined', inject(function (radialService) {
    expect(radialService).toBeDefined()
  }))

  it('should have getNsatPeerGroup function defined', inject(function (radialService) {
    expect(radialService.getNsatPeerGroup).toBeDefined()
  }))

  it('should have getNsciPeerGroup function defined', inject(function (radialService) {
    expect(radialService.getNsciPeerGroup).toBeDefined()
  }))
})
