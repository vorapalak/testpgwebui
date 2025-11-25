'use strict';

var boardModule = angular.module('boardModule',
    [
      'ui.router',
      'ngMessages',
      'gridster',

      // board sub elements
      'boardToolbarModule',
      'boardNamingModule',
      'boardDeleteConfirmModule',

    ]);

boardModule.config([
  '$stateProvider',
  '$urlRouterProvider',
  function($stateProvider, $urlRouterProvider){
  
    $stateProvider
    .state('board/error', {
      url           : '/board/error',
      templateUrl   : 'components/board/board-error/board-error.html',
      controller    : 'BoardErrorController',
      controllerAs  : 'boardVm'
    })
      .state('board/create', {
        url           : '/board/create',
        templateUrl   : 'components/board/board-create/board-create.html',
        controller    : 'BoardCreateController',
        controllerAs  : 'boardVm'
      })
      .state('board', {
        url           : '/board/{boardId}',
        templateUrl   : 'components/board/board-view/board-view.html',
        controller    : 'BoardViewController',
        controllerAs  : 'boardVm'
      })
  }
]);