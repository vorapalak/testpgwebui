"use strict";

var httpInterceptorModule = angular.module('httpInterceptorModule', []);

httpInterceptorModule.config(['$httpProvider', function($httpProvider){
  
   $httpProvider.interceptors.push('httpInterceptorService');
}]);

httpInterceptorModule.factory('httpInterceptorService', ['$q', '$sessionStorage',
                                               function ($q, $sessionStorage) {

  return {
    request: function (config) {
      config.headers = config.headers || {};

      //To check urlwhich is only WEBAPI url and we need to append the timestamp
      var res=config.url.indexOf(".html") > -1;
      var res1=config.url.indexOf("ui-grid") > -1;

      if( res==false && res1==false) { 
      //Fetch time stamp from closure function getTimeStamp to the url
      config.url=config.url+"?timestamp="+getTimeStamp();
     }
 
      if ($sessionStorage.token) {
        config.headers.Authorization = 'Bearer ' + $sessionStorage.token;
        config.headers.requestVerificationToken = $sessionStorage.requestVerificationToken;
      }
      return config;
    },

    response: function (response) {
      if (response.status === 401) {
        // handle the case where the user is not authenticated
      }
      return response || $q.when(response);
    }
  };
 
//This is closure function returning Timestamp to the url
  function getTimeStamp(){
      return  new Date().getTime();
  }

}]);
