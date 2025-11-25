'use strict';

var chartDataApiModule = angular.module('chartDataApiModule',['ngResource']);

chartDataApiModule.factory('chartDataApi', ['$resource', 'ENV', function($resource, ENV){
 
  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/widgetdata';
  var url = apiUrl;

  return $resource(
    url + '/:widgetId/',
    {},
    {
      getChartDataByWidgetId: {
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  );
}]);