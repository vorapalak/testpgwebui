describe('licenseAgreementModule.service', function () {
  var factory, api, modal, getCallback,
    saveCallback, onAccept, data,
    modalAccept, modalReject, $location

  beforeEach(module('licenseAgreementModule.service'))

  beforeEach(module(function ($provide) {
    $location = jasmine.createSpyObj('$location', ['path'])
    modal = jasmine.createSpyObj('licenseAgreementFactory', ['openModalPick'])
    api = jasmine.createSpyObj('eulaApi', ['save', 'get'])
    onAccept = jasmine.createSpy('onAccept')
    data = {
      response: {
        status: null
      }
    }

    api.get.and.returnValue({
      $promise: {
        then: function (c) {
          getCallback = c
        }
      }
    })

    api.save.and.returnValue({
      $promise: {
        then: function (c) {
          saveCallback = c
        }
      }
    })

    modal.openModalPick.and.returnValue({
      then: function (accept, reject) {
        modalAccept = accept
        modalReject = reject
      }
    })

    $provide.value('licenseAgreementFactory', modal)
    $provide.value('eulaApi', api)
    $provide.value('$location', $location)
    $provide.constant('eulaStatus', {
      ACCEPTED: true,
      DECLINED: false,
      NOT_ACCEPTED: false
    })
  }))

  beforeEach(inject(function (licenseAgreementService) {
    factory = licenseAgreementService
  }))

  describe('validate', function () {
    beforeEach(function () {
      factory.validate(onAccept)
    })

    describe('eula was accepted before', function () {
      it('should execute the callback', function () {
        data.response.status = 1
        getCallback(data)
        expect(onAccept).toHaveBeenCalled()
        expect(api.save).not.toHaveBeenCalled()
        expect(modal.openModalPick).not.toHaveBeenCalled()
      })
    })

    describe('user accepts eula', function () {
      beforeEach(function () {
        data.response.status = 3
        getCallback(data)
        modalAccept()
        saveCallback()
      })

      it('should call update with TRUE', function () {
        expect(modal.openModalPick).toHaveBeenCalled()
        expect(onAccept).toHaveBeenCalled()
        expect(api.save).toHaveBeenCalledWith(jasmine.objectContaining({accepted: true}))
      })
    })

    describe('user rejects eula', function () {
      beforeEach(function () {
        data.response.status = 3
        getCallback(data)
        modalReject()
        saveCallback()
      })

      it('should call update with FALSE', function () {
        expect(modal.openModalPick).toHaveBeenCalled()
        expect(onAccept).not.toHaveBeenCalled()
        expect(api.save).toHaveBeenCalledWith(jasmine.objectContaining({accepted: false}))
        expect($location.path).toHaveBeenCalledWith('/eula-error')
      })
    })
  })
})
