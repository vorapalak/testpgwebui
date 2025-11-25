angular.module('nsciMeasureApi', [
  'ngResource'
])
.factory('nsciMeasureApi', [
  'ENV',
  '$resource',
  function NsciMeasureApi (ENV, $resource) {
    const URL = ENV.URL + '/Api/Nps/Export/NsciMeasure'

    return $resource(URL, {}, {
      query: {
        method: 'GET',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          convert
        ]
      }
    })

    function convert (data) {
      return data.response.map(function (measure) {
        return {
          id: measure.id,
          label: measure.name
        }
      })
    }
  }
])
