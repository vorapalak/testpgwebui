angular.module('licenseAgreementModule.service', [
  'eulaApiModule'
]).factory('licenseAgreementService', [
  'licenseAgreementFactory',
  'eulaApi',
  '$location',
  'eulaStatus',
  function (licenseAgreementFactory, eulaApi, $location, eulaStatus) {
    return {
      validate: validate
    }

    function onReject () {
      $location.path('/eula-error')
    }

    function update (status, callback) {
      eulaApi.save({accepted: status}).$promise.then(callback)
    }

    function validate (onAccept) {
      eulaApi.get().$promise.then(function (data) {
        if (data.response.status === 1) {
          onAccept()
        } else {
          licenseAgreementFactory.openModalPick().then(
            update.bind(this, eulaStatus.ACCEPTED, onAccept),
            update.bind(this, eulaStatus.DECLINED, onReject)
          )
        }
      })
    }
  }
])
