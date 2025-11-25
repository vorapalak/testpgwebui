'use strict';

var apiFactory = angular.module('apiFactory',
  [
    'ngResource',
    'serviceApiModule',
    'userProfileApiModule',
    'dashboardApiModule',
    'widgetTypeApiModule',
    'filterApiModule',
    'metricApiModule',
    'widgetApiModule',
    'chartDataApiModule',
    'chartConfigurationApiModule',
    'benchmarkApiModule',
    'staticDashboardApiModule',
    'heartBeatApiModule',
    'engagementNurseRolesApi',
    'pxUnitAdminApi',
    'userManagementApi'
  ]);

apiFactory.factory('apiFactory', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/';
  var url = apiUrl;

  var apiFactory = $resource(url +':actionName',
    // default parameters of the API
    {
        // headers: {
        //   'Accept': 'application/json',
        //   'Content-Type': 'application/json',
        // }
    },

    // Custom Action Methods of API
    {
      token: {
        method: 'POST',
        params: {
        },
        headers: {
          'Content-Type': 'application/json, application/x-www-form-urlencoded'
        },

        url: ENV.URL + '/token',
        transformResponse: function(data, headers){
          return {
            header : JSON.parse(data)
          }
        }
      },

      isNewVersion: {
        method: 'GET',
        params: {
          actionName: 'version',
        },
        transformResponse: function(data, headers){
          var response = {}
          response.data = JSON.parse(data);
          response.headers = headers();
          return response;
        }
      },

      accounts: {
        method: 'GET',
        params: {
          actionName: 'accounts',
        },
        transformResponse: function(data, headers){
          var response = {}
          response.data = JSON.parse(data);
          response.headers = headers();
          return response;
        }
      },

       getAccountDetails: {
        method: 'GET',
        params: {
          actionName: 'GetAccountDetails',
        },
        transformResponse: function(data, headers){
          var response = {}
          response.data = JSON.parse(data);
          response.headers = headers();
          return response;
        }
      },

      getAppId: {
        method: 'GET',
        params: {
          actionName: 'GetAppId',
        },
        transformResponse: function(data, headers){
          var response = {}
          response.data = JSON.parse(data);
          response.headers = headers();
          return response;
        }
      },

      getAccountsForExternalLogin: {
        method: 'GET',
        params: {
          actionName: 'GetAccountsForExternalLogin',
        },
        transformResponse: function(data, headers){
          var response = {}
          response.data = JSON.parse(data);
          response.headers = headers();
          return response;
        }
      },

      logout: {
        method: 'GET',
        params: {
        },
        url: url + 'Logout',
      },

      timeoutLogout: {
        method: 'GET',
        params: {
        },
        url: url + 'TimeoutLogout',
      }
    }
  );

  return apiFactory;
}]);
