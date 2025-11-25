'use strict';

var chartTreeViewDataApiModule = angular.module('chartTreeviewDataApiModule',['ngResource']);

chartTreeViewDataApiModule.factory('chartTreeviewDataApi', ['$resource', 'ENV', function($resource, ENV){
 
  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/widgetdata/gettreeview';
  var url = apiUrl;

  return $resource(
    url + '/:widgetId/',
    {},
    {
      getTreeviewDataById:{
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);
          return data;
        }
      }
    }
  );
}]);