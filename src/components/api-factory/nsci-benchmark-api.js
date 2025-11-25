angular.module('nsciBenchmarkApi', [
  'ngResource',
  'utilityModule'
])
.factory('nsciBenchmarkApi', [
  'ENV',
  '$resource',
  '_',
  function NsciBenchmarkApi (ENV, $resource, _) {
    const URL = ENV.URL + '/Api/Nps/Export/NsciBenchmarks'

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
