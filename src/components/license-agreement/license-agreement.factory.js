angular.module('licenseAgreementModule.factory', [
  'eulaLogApiModule'
]).factory('licenseAgreementFactory', ['$uibModal', 'eulaStatus', 'eulaLogApi', '$sessionStorage',
  function ($uibModal, eulaStatus, eulaLogApi, $sessionStorage) {
    return {
      openModalPick: openModalPick,
      openModalView: openModalView
    }

    function openModalPick () {
      return openModal(eulaStatus.NOT_ACCEPTED)
    }

    function openModalView () {
      return openModal(eulaStatus.ACCEPTED)
    }

    function openModal (hasAccepted) {
      if (hasAccepted) {
        eulaLogApi.save({clientId: $sessionStorage.userProfile.clientId})
      }
      var modalInstance = $uibModal.open({
        backdrop: 'static',
        animation: true,
        component: 'licenseAgreement',
        resolve: { hasAccepted: hasAccepted }
      })

      return modalInstance.result
    }
  }
])
