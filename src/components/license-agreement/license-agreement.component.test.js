describe('component: licenseAgreement', function () {
  var $uibModalInstance, ctrl

  beforeEach(module('licenseAgreementModule'))

  beforeEach(inject(function ($componentController) {
    $uibModalInstance = jasmine.createSpyObj('$uibModalInstance', ['close', 'dismiss'])
    $uibModalInstance.resolve = { hasAccepted: true }
    ctrl = $componentController('licenseAgreement', null, $uibModalInstance)
  }))

  it('should have the hasAccepted flag defined', function () {
    expect(ctrl.hasAccepted).toBeDefined()
  })

  it('the method accept should call the modalInstance.close method', function () {
    ctrl.accept()
    expect($uibModalInstance.close).toHaveBeenCalled()
  })

  it('the method accept should call the modalInstance.dismiss method', function () {
    ctrl.decline()
    expect($uibModalInstance.dismiss).toHaveBeenCalled()
  })
})

