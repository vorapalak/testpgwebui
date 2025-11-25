'use strict';

var boardToolbarModule = angular.module('boardToolbarModule', []);

boardToolbarModule.directive('boardToolbar', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/board/board-toolbar/board-toolbar.html'
  };
}]);