angular.module('eulaApiModule', ['ngResource'])
.factory('eulaApi', ['$resource', 'ENV', function ($resource, ENV) {
  var url = ENV.URL + '/api'

  return $resource(
    url + '/EndUserLicenseAgreement'
  )
}])
