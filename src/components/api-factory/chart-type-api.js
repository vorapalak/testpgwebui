'use strict';

var chartTypeApiModule = angular.module('chartTypeApiModule',['ngResource']);

chartTypeApiModule.factory('chartApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/ChartType/Defaults';
  var url = apiUrl;

  return $resource(
    url,
    {},
    {
      getChartType: {
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  );
}]);

