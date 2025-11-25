angular.module('chartsModule.common.states', [])
.factory('widgetState', [
  function () {
    var states = {
      LOADING: 'LOADING',
      LOADED: 'LOADED',
      NO_DATA_AVAILABLE: 'NO_DATA_AVAILABLE',
      PEERGROUP_N_LESS_THAN_MINIMUM: 'PEERGROUP_N_LESS_THAN_MINIMUM',
      REQUEST_TIMEOUT: 'REQUEST_TIMEOUT',
      NO_SITE_PERMISSIONS: 'NO_SITE_PERMISSIONS'
    }

    function isError (state) {
      switch (state) {
        case states.NO_DATA_AVAILABLE:
        case states.PEERGROUP_N_LESS_THAN_MINIMUM:
        case states.REQUEST_TIMEOUT:
        case states.NO_SITE_PERMISSIONS:
          return true

        default:
          return false
      }
    }

    return angular.extend(states, {
      isError: isError
    })
  }
])
