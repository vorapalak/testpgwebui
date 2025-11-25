'use strict'

angular.module('staticBoardMenuModule', [])

angular.module('staticBoardMenuModule').directive('staticBoardMenu', [function () {
  return {
    restrict: 'E',
    templateUrl: './components/static-board/static-board-menu/static-board-menu.html',
    controller: 'StaticBoardMenuController',
    controllerAs: 'sbmVm'
  }
}])

angular.module('staticBoardMenuModule').controller('StaticBoardMenuController', [
  '$rootScope',
  '$sessionStorage',
  '$state',
  '$scope',
  '_',
  function (
    $rootScope,
    $sessionStorage,
    $state,
    $scope,
    _
  ) {
    var pxDashboardType = 2
    var sbmVm = this
    $rootScope.pageClass = 'board'
    sbmVm.showMagnet = ($sessionStorage.userProfile && $sessionStorage.userProfile.isMagnetAuthorized) ? $sessionStorage.userProfile.isMagnetAuthorized : false
    sbmVm.magnetSuppressed = ($sessionStorage.userProfile && $sessionStorage.userProfile.isMagnetSuppressed) ? $sessionStorage.userProfile.isMagnetSuppressed : false
    sbmVm.sessionStorage = $sessionStorage

    $scope.$watch('sbmVm.sessionStorage.staticBoards', function (newValue) {
      sbmVm.showMagnet = ($sessionStorage.userProfile && $sessionStorage.userProfile.isMagnetAuthorized) ? $sessionStorage.userProfile.isMagnetAuthorized : false
      sbmVm.magnetSuppressed = ($sessionStorage.userProfile && $sessionStorage.userProfile.isMagnetSuppressed) ? $sessionStorage.userProfile.isMagnetSuppressed : false
      sbmVm.staticBoards = $sessionStorage.staticBoards
      if (sbmVm.magnetSuppressed) {
        pxOnly()
      }
    }, true)

    $scope.$on('nps-menu-ready', function (event, args) {
      sbmVm.staticBoards = $sessionStorage.staticBoards
      if (sbmVm.magnetSuppressed) {
        pxOnly()
      }
    })

    sbmVm.goToStaticBoard = function (dashboardTypeId, dashboardName) {
      $state.go('staticBoard', { 'dashboardTypeId': dashboardTypeId })
      $rootScope.pageTitle = dashboardName + ' - Press Ganey Online'
    }

    function pxOnly () {
      sbmVm.staticBoards = _.filter($sessionStorage.staticBoards, function (board) {
        return board.dashboardTypeId === pxDashboardType
      })
    }
  }
])
