'use strict';

angular.module('heartBeatApiModule',['ngResource']);

angular.module('heartBeatApiModule').factory('heartBeatApi', ['$resource', 'ENV', function($resource, ENV){
  var apiUrl    = ENV.URL + '/api';
  var url = apiUrl;

  return $resource(
    url,
    {},
    {
      heartbeatGet: {
        method: 'GET',
        url: url + '/heartbeat',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  );
}]);