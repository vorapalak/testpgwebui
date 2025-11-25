angular.module('utilityModule.jquery', [])
.factory('jQuery', [
  '$window',
  function ($window) {
    return $window.jQuery
  }
])
