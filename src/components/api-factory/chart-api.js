'use strict';

var chartApiModule = angular.module('chartApiModule',['ngResource']);

chartApiModule.factory('chartWidgetApi', ['$resource', 'ENV', function($resource, ENV){
  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/widget/:widgetId/chart';
  var url = apiUrl;

  return $resource(
    url,
    {},
    {
      getChartByWidgetId: {
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  );
}]);