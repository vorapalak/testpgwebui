'use strict';

angular.module('inactivityModule', ['ngIdle'])

.config(['IdleProvider', function(IdleProvider){
  // configure Idle settings
  var idleStartTime = 30 // seconds //30
  var timoutTime = idleStartTime*60 + idleStartTime; // 30 * 60 - idleStartTime
  var keepAliveTriggerInterval = 18 * 60; // Every 18 minutes

  IdleProvider.idle( idleStartTime );
  IdleProvider.timeout( timoutTime );
}])

.run(['Idle', function(Idle){
    // start watching when the app runs. also starts the Keepalive service by default.
    Idle.watch();
}])

.controller('InactivityController',
            [
              '$scope',
              'Idle',
              '$state',
              '$sessionStorage',
              'inactivityService',
              'userProfileService',
              'apiFactory',
              'globalMessagesService',
    function(
              $scope,
              Idle,
              $state,
              $sessionStorage,
              inactivityService,
              userProfileService,
              apiFactory,
              gmService
            ){

  var iaVm = this;

  $scope.events = [];

  $scope.$on('IdleStart', function() {
    // the user appears to have gone idle
    console.log('idleStart after 3 second');
  });

  $scope.$on('IdleTimeout', function() {
    // the user has timed out (meaning idleDuration + timeout has passed without any activity)
    // this is where you'd log them
    console.log('idleTimed Out 6 second');
    apiFactory.timeoutLogout()
        .$promise.then(function(response){
          console.log('Logout Success', response);
          iaVm.clearSessionAndTransferRequest();
        }, function(error){
          gmService.addMessage("An error occured while logging out.", 'error');
          console.log('Logout Error', error);
          iaVm.clearSessionAndTransferRequest();
    });
  });

  iaVm.clearSessionAndTransferRequest = function() {
      //is IpAdmin login ?
      if (typeof $sessionStorage.isIpAdminLogin !== 'undefined' && $sessionStorage.isIpAdminLogin === true) {
        userProfileService.clearAllSessionStorage();
        inactivityService.inactivity = true;
        $state.go('logout');
      }
      //regular login
      else {
        userProfileService.clearAllSessionStorage();
        $state.go('login');
      }
  };

  $scope.$on('IdleEnd', function() {
    // the user has come back from AFK and is doing stuff. if you are warning them, you can use this to hide the dialog
    console.log('idleEnd when Activity Starts');
  });

  $scope.$on('Keepalive', function() {
    // do something to keep the user's session alive
    console.log('keepalive, back to life');
  });
}]);
