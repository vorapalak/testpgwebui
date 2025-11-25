angular.module('utilityModule.highcharts', [])
.factory('highcharts', [
  '$window',
  function ($window) {
    return $window.Highcharts
  }
])
