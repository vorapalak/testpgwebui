angular.module('ndnqiBenchmarkApi', [
  'ngResource',
  'utilityModule'
])
.factory('ndnqiBenchmarkApi', [
  'ENV',
  '$resource',
  '_',
  function NdnqiBenchmarkApi (ENV, $resource, _) {
    const URL = ENV.URL + '/Api/Nps/Export/NdnqiBenchmarks'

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
      return _.sortBy(data.response, function (response) { return response.label.toLowerCase() })
    }
  }
])
