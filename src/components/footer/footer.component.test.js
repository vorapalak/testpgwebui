describe('component: pgoFooter', function () {
  var $componentController, ctrl, licenseAgreementFactory

  beforeEach(module('footerModule'))
  beforeEach(module('licenseAgreementModule'))

  beforeEach(module(function ($provide) {
    licenseAgreementFactory = jasmine.createSpyObj('licenseAgreementFactory', ['openModalView'])
    $provide.value('licenseAgreementFactory', licenseAgreementFactory)
  }))

  beforeEach(inject(function (_$componentController_) {
    $componentController = _$componentController_
  }))

  beforeEach(function () {
    ctrl = $componentController('pgoFooter', null, licenseAgreementFactory)
  })

  it('the method openEulaModal should call the licenseAgreementFactory.openModalView method', function () {
    ctrl.openEulaModal()
    expect(licenseAgreementFactory.openModalView).toHaveBeenCalled()
  })
})

