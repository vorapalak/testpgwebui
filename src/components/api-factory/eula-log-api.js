angular.module('eulaLogApiModule', ['ngResource'])
.factory('eulaLogApi', ['$resource', 'ENV', function ($resource, ENV) {
  var url = ENV.URL + '/api'

  return $resource(
    url + '/EndUserLicenseAgreementLog'
  )
}])
