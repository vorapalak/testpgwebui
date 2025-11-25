// benchmark api
'use strict';

var benchmarkApiModule = angular.module('benchmarkApiModule',
  [
    'ngResource'
  ]);

benchmarkApiModule.factory('benchmarkApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/';
  var url = apiUrl;

  return $resource(
    url + 'Service/:serviceId/Site/:siteId/Client/:clientId/Benchmarks'
  );


}]);