'use strict';

angular.module('inactivityModule')

.factory('inactivityService', [function(){
  var service = {};

  service.inactivity = false;


  service.resetActivity = function(){
    service.inactivity = false;
  }

  return service;
}]);