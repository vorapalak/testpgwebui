angular.module('utilityModule.naturalSort', [])
.factory('naturalSort', ['$window', function ($window) {
  return $window.naturalSort
}])
