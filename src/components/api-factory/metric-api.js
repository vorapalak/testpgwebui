angular.module('metricApiModule', ['ngResource'])
.factory('metricApi', ['$resource', 'ENV', function ($resource, ENV) {
  var url = ENV.URL + '/api'

  return $resource(
    url + '/Metrics'
  )
}])
