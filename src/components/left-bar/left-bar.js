'use strict'

var leftBarModule = angular.module('leftBarModule', [])

leftBarModule.directive('leftBarFeature', [function () {
  return {
    restrict: 'A',
    scope: {

    },
    templateUrl: 'components/left-bar/left-bar.html',
    controller: 'LeftBarController',
    controllerAs: 'leftbar',
    link: function (scope, elem, attr) {
      // Default Left Sub Menus will be closed
      angular.element('li.sub-nav-container').children('ul.sub-nav').hide()

      // Toggling Left Sub Menu on clicks
      angular.element('li.sub-nav-container').on('click', function (event) {
        angular.element(this).children('ul.sub-nav').show()
        angular.element(this).siblings().children('ul.sub-nav').hide()
        event.stopPropagation()
      })

      // Close Opened Left Sub Menu on click off
      angular.element('body').on('click', function () {
        angular.element('li.sub-nav-container').children('ul.sub-nav').hide()
      })
    }
  }
}])

leftBarModule.controller('LeftBarController', [
  '$sessionStorage',
  '$scope',
  'boardService',
  'wizardContainerService',
  '$state',
  function (
    $sessionStorage,
    $scope,
    boardService,
    wizardContainerService,
    $state) {
    var leftbar = this

    leftbar.targetUID = $sessionStorage.userProfile.accountId
    leftbar.boards = $sessionStorage.boards
    leftbar.defaultBoard = boardService.getDefaultBoard()

    leftbar.goToBoard = function (boardIdInput) {
      wizardContainerService.closeAndReset()
      $state.go('board', { 'boardId': boardIdInput })
    }
  }
])
