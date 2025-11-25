angular.module('utilityModule.moment', [])
.factory('moment', [
  '$window',
  function ($window) {
    return $window.moment
  }
])
