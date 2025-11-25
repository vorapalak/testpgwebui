//heartBeat.js
angular.module('heartBeatModule', []);

angular.module('heartBeatModule').factory('heartBeatService', [
  '$q',
  'heartBeatApi',
  '$interval',
  function(
    $q,
    heartBeatApi,
    $interval
  ) {

    var promise;
    var heartBeatService = {};

    heartBeatService.startHeartbeat = function() {
      return startHeartbeat();
    }

    heartBeatService.stopHeartbeat = function() {
      return stopHeartbeat();
    }

    function startHeartbeat() {
      promise = $interval(function() {
        heartBeatApi
          .heartbeatGet()
          .$promise
          .then(function(data) {
            console.log('heartbeat api response............');
          }, function(error) {
            console.log('An error occured while heartbeat api response.');
          });
      }, 1080000);
    }

    function stopHeartbeat() {
      console.log("Stopping heartbeat service");
      $interval.cancel(promise)
    }

    return heartBeatService;
  }
]);
