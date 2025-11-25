'use strict';

angular.module('staticBoardModule', ['ui.router', 'ngMessages']);

angular.module('staticBoardModule').config([
  '$stateProvider',
  '$urlRouterProvider',
  function(
    $stateProvider, 
    $urlRouterProvider
  ){
  
    $stateProvider
      .state('staticBoard', {
        url           : '/staticBoard/{dashboardTypeId}',
        templateUrl   : 'components/static-board/static-board-view/static-board-view.html',
        controller    : 'StaticBoardViewController',
        controllerAs  : 'staticBoardVm'
      })
  }
]);