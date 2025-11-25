'use strict';

var dashboardApiModule = angular.module('dashboardApiModule',
  [
    'ngResource'
  ]);

dashboardApiModule.factory('dashboardApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api';
  var url = apiUrl;

  // FOR MOCK
  // return $resource(uiMockUrl+'getDashboard-success.json');
  return $resource(url + '/dashboard',
    {},
    {
      dashboardListGet: {
        method: 'GET',
        url: url + '/account/:accountId/dashboard',
      },

      dashboardGet: {
        method: 'GET',
        url: url + '/account/:accountId/dashboard/:dashboardId',
      },

      widgetGet: {
        method: 'GET',
        url: url + '/dashboard/:dashboardId/dashboardWidget/:widgetId',
      },

      update: {
        method: 'PUT',
      },

      delete: {
        method: 'DELETE',
        url: url + '/dashboard/:dashboardId',
      },

      save: {
        method: 'POST',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          data.response.links = [];
          return data;
        }
      },

      dashboardWidgetUpdate: {
        method: 'PUT',
        url: url + '/dashboardWidget'
      }
    }
  );
}]);