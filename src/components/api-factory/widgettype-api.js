// WidgetType has
//   WidgetType &
//   Timeframes
//   ChartTypes

'use strict';

var widgetTypeApiModule = angular.module('widgetTypeApiModule',
  [
    'ngResource'
  ]);

widgetTypeApiModule.factory('widgetTypeApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/widgetType';
  var url = apiUrl;

  return $resource(url + '/:widgetTypeId/:actionName',
    {},
    {
      getWidgetType: {
        method: 'GET',
        url: apiUrl,
        cache: true,
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    },
    {
      getTimeFramesByWidgetTypeId: {
        method: 'GET',
        url: apiUrl + '/:widgetTypeId/TimeFrames',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    },
    {
      getChartTypesByWidgetTypeId: {
        method: 'GET',
        url: apiUrl + '/:widgetTypeId/ChartTypes',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  	);
}]);