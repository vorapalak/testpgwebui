angular.module('utilityModule.arrays', [])
  .factory('_', ['$window', function ($window) {
    return $window._
  }]
)
