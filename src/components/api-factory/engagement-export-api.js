 /* global Blob */
angular.module('engagementExportApi', [])
.factory('engagementExportApi', [
  '$q',
  '$http',
  'ENV',
  function ($q, $http, ENV) {
    const url = ENV.URL + '/api/nps/engagementexport'

    const errorTypes = {
      NO_DATA_AVAILABLE: 'NO_DATA_AVAILABLE',
      REQUEST_CANCELLED: 'REQUEST_CANCELLED',
      RESPONSE_ERROR: 'RESPONSE_ERROR'
    }

    return {
      createExport: createExport,
      errorTypes: errorTypes
    }

    function createExport (options, cancellation) {
      return $http.post(url, options, {
        responseType: 'arraybuffer',
        timeout: cancellation
      })
      .then(success, error)
    }

    function success (res) {
      if (res.status === 204) {
        return $q.reject({
          type: errorTypes.NO_DATA_AVAILABLE,
          response: res
        })
      }

      return new Blob([res.data], {type: 'application/pdf'})
    }

    function error (res) {
      const errorType = res.status === -1
        ? errorTypes.REQUEST_CANCELLED
        : errorTypes.RESPONSE_ERROR

      return $q.reject({
        type: errorType,
        response: res
      })
    }
  }
])
