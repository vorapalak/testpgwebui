'use strict';

angular.module('staticDashboardApiModule', ['ngResource']);

angular.module('staticDashboardApiModule').factory('staticDashboardApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api';
  var url = apiUrl;
  
  return $resource(url + '/staticDashboard',
    {},
    {
      staticDashboardListGet: {
        method: 'GET',
        url: url + '/Nps/Account/{accountId}/Client/{clientId}/dashboardTypes'
      }
    }
  );
}]);