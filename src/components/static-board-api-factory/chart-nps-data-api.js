'use strict';

angular.module('chartNpsDataApiModule', ['ngResource']);

angular.module('chartNpsDataApiModule').factory('chartNpsDataApi', [
  '$resource', 
  '$timeout', 
  '$q', 
  'ENV', 
  function(
    $resource, 
    $timeout, 
    $q, 
    ENV
  ) {

  var uiMockUrl = '/mockjson';
  var apiUrl = ENV.URL + '/api/nps/widgetdata';
  var url = apiUrl;

  return $resource(
    url, {}, {
      getUnitPerformanceWidgetData: {
        method: 'POST',
        url: url + '/:chartName',
      },
      ///http://pe-ir-app1d/api/Nps/Dashboard/1/DashboardWidget/7
      getUnitPerformanceWidgetDataMock: {
        method: 'GET',
        url: uiMockUrl + '/:chartName' + '.json',
      },

      //PxRadials API
      getPxRadialWidgetData: {
        method: 'POST',
        url: url + '/pxradial',
        cancellable: true,
        transformResponse: function(data, header) {
          data = JSON.parse(data);
          return data;
        }
      },

      //NsatRadials API
      getNsatRadialWidgetData: {
        method: 'POST',
        url: url + '/:chartName',
        transformResponse: function(data, header) {
          data = JSON.parse(data);
          return data;
        }
      },

      //NsciRadials API
      getNsciRadialWidgetData: {
        method: 'POST',
        url: url + '/:chartName',
        cancellable: true,
        transformResponse: function(data, header) {
          data = JSON.parse(data);
          return data;
        }
      },

      //NsatEngagementRadials API
      getNsatEngRadialWidgetData: {
        method: 'POST',
        url: url + '/:chartName',
        transformResponse: function(data, header) {
          data = JSON.parse(data);
          return data;
        }
      }

    });
}]);
