'use strict';

var logoutModule = angular.module('logoutModule',
    [
      'ngMessages',
      'ui.router',
      'ui.bootstrap'
    ]);

logoutModule.config([
  '$stateProvider',
  '$urlRouterProvider',
  function($stateProvider, $urlRouterProvider){
  
    $stateProvider
      .state('logout', {
        url           : '/logout',
        templateUrl   : 'components/logout-page/logout-page.html',
        controller    : 'LogoutController',
        controllerAs  : 'logoutVm'
      })
  }
]);


logoutModule.controller('LogoutController',
              ['$scope',
               '$sessionStorage',
               '$localStorage',
               'inactivityService',
               'heartBeatService',
      function($scope,
               $sessionStorage,
               $localStorage,
               inactivityService,
               heartBeatService){

  
  $scope.date = new Date();
  
  var logoutVm = this;

  logoutVm.inactivity = inactivityService.inactivity;

  inactivityService.resetActivity();

  heartBeatService.stopHeartbeat();
  
}]);