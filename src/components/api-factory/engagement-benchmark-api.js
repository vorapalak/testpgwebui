angular.module('engagementBenchmarkApi', [
  'ngResource',
  'utilityModule'
])
.factory('engagementBenchmarkApi', [
  'ENV',
  '$resource',
  '_',
  function engagementBenchmarkApi (ENV, $resource, _) {
    const URL = ENV.URL + '/Api/Nps/Export/EngagementBenchmarks'

    return $resource(URL, {}, {
      query: {
        method: 'GET',
        params: {clientId: null},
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
