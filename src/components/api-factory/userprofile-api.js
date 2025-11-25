'use strict';

var userProfileApiModule = angular.module('userProfileApiModule',
  [
    'ngResource'
  ]);

userProfileApiModule.factory('userProfileApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/account';
  var url = apiUrl;

  // FOR MOCK
  // return $resource(uiMockUrl+'userProfile-success.json');
  return $resource(
    url + '/:accountId/userProfile',
    {},
    {
      get: {
        method: 'GET',
        transformResponse: function(data, header){
          data = JSON.parse(data);

          getServiceList(data.response.services);

          getServiceBreakdownDefaults(data.response.serviceBreakdownDefaults);

          return data;
        }
      }
    }
  );

  function getServiceBreakdownDefaults(breakdownArray) {
        var breakdownList = [];

        breakdownArray.forEach(function (breakdown) {
            breakdownList.push(breakdown);
        });

        return breakdownList;

    }


  function getServiceList(serviceArray){
    var serviceList = [];
    
    serviceArray.forEach(function(service){
      allSelectedSites(service.sites);
      serviceList.push(service);
    });

    return serviceList;
  }


  function allSelectedSites(sitesArray){
    var siteList = [];
    
    sitesArray.forEach(function(item){
      item.selected = true;

      // ADDED FOR NCC, DISABLE FIELD
      item.disabled = true;
      siteList.push(item);
    });
    
    
    return siteList;
  }

}]);