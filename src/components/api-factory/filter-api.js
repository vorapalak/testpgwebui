// FilterApi has
//   filter
//   filterValue

'use strict';

var filterApiModule = angular.module('filterApiModule',
  [
    'ngResource'
  ]);

filterApiModule.factory('filterApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/service';
  var url = apiUrl;


  return $resource(url + '/:serviceId/:actionName', {}, {
    getFilters: {
      url: url + '/:serviceId/filters',
      method: 'GET',
      // transformResponse: function(data, header){

      //   data = JSON.parse(data);
      //   data.response.filters = data.response; 

      //   return data;
      // }
    },

    getFilterValues: {
      url: url + '/:serviceId/filter/:filterId',
      method: 'GET'
    }
  });
}]);