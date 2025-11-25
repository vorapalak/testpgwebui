// WidgetType has
//   WidgetType &
//   Timeframes
//   ChartTypes

'use strict';

var chartConfigurationApiModule = angular.module('chartConfigurationApiModule',['ngResource']);

chartConfigurationApiModule.factory('chartConfigurationApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/ChartType/Defaults';
  var url = apiUrl;

  // FOR MOCK
  // return $resource(uiMockUrl+'getWidgetType-success.json');
  return $resource(
    url + '/:widgetId',
    {},
    {
      getChartConfigurationByWidgetId: {
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          console.log('header >>>>>>>>>>>>>>> ', header);
          console.log('data chartdata >>>>>>>>>>>>>>> ', data);
          return data;
        }
      }
    }
  );
}]);