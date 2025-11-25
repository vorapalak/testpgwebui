describe('factory: licenseAgreementFactory', function () {
  var $uibModal, factory, resultObject, eulaLogApi,
    $sessionStorage

  beforeEach(module('licenseAgreementModule'))

  beforeEach(module(function ($provide) {
    $uibModal = jasmine.createSpyObj('$uibModal', ['open'])
    eulaLogApi = jasmine.createSpyObj('eulaLogApi', ['save'])
    resultObject = {}
    $uibModal.open.and.returnValue({result: resultObject})
    $sessionStorage = {
      userProfile: {
        clientId: 1
      }
    }
    $provide.value('$sessionStorage', $sessionStorage)
    $provide.value('$uibModal', $uibModal)
    $provide.value('eulaLogApi', eulaLogApi)
    $provide.constant('eulaStatus', {
      ACCEPTED: true,
      DECLINED: false,
      NOT_ACCEPTED: false
    })
  }))

  beforeEach(inject(function (licenseAgreementFactory) {
    factory = licenseAgreementFactory
  }))

  describe('openModalPick', function () {
    var modalResult
    beforeEach(function () {
      modalResult = factory.openModalPick()
    })

    it('openModel should not call the eulaLogApi.save', function () {
      expect(eulaLogApi.save).not.toHaveBeenCalled()
    })

    it('openModalPick should call the $uibModal.open method with hasAccepted flag false', function () {
      expect($uibModal.open).toHaveBeenCalledWith(getModalConfigMock(false))
    })

    it('should return modalResult equals resultObject', function () {
      expect(modalResult).toBe(resultObject)
    })
  })

  describe('openModalView', function () {
    var modalResult
    beforeEach(function () {
      modalResult = factory.openModalView()
    })

    it('openModel should call the eulaLogApi.save', function () {
      expect(eulaLogApi.save).toHaveBeenCalledWith({clientId: $sessionStorage.userProfile.clientId})
    })

    it('openModalView should call the $uibModal.open method with hasAccepted flag true', function () {
      expect($uibModal.open).toHaveBeenCalledWith(getModalConfigMock(true))
    })

    it('should return modalResult equals resultObject', function () {
      expect(modalResult).toBe(resultObject)
    })
  })

  function getModalConfigMock (hasAccepted) {
    return {
      backdrop: 'static',
      animation: true,
      component: 'licenseAgreement',
      resolve: { hasAccepted: hasAccepted }
    }
  }
})

