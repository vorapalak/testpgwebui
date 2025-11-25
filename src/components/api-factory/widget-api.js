// widget api

'use strict';

var widgetApiModule = angular.module('widgetApiModule',
  [
    'ngResource'
  ]);

widgetApiModule.factory('widgetApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/widget';
  var url = apiUrl;

  return $resource(url, {

  },
  {
    update: {
      method: 'PUT'
    },
    delete: {
      method: 'DELETE',
      url: apiUrl + '/:widgetId'
    }
  });

}]);