'use strict';

angular.module('staticBoardModule').controller('StaticBoardViewController', [
  '$rootScope',
  'globalMessagesService',
  'staticDashboardApi',
  '$uibModal',
  '$state',
  '$scope',
  'staticBoardService',
  '$http',
  '$sessionStorage',
  '$q',
  function(
    $rootScope,
    gmService,
    staticDashboardApi,
    $uibModal,
    $state,
    $scope,
    staticBoardService,
    $http,
    $sessionStorage,
    $q
  ) {
    // Go back to app if not logged in
    if (typeof $sessionStorage.token === 'undefined') {
      $state.go("login");
    }

    var staticBoardVm = this;
    var boardTypeId = parseInt($state.params.dashboardTypeId);

    staticBoardVm.errorMessage = {};

    checkAndGetCurrentStaticBoard(boardTypeId);

    function checkAndGetCurrentStaticBoard(dashboardTypeId) {
      // if board found
      if (staticBoardService.boardIdList().indexOf(dashboardTypeId) > -1) {
        staticBoardVm.currentStaticBoard = staticBoardService.getBoardFromId(dashboardTypeId);
        staticBoardVm.currentStaticBoard.widgets = [];
        callStaticDashboardInfoApi(staticBoardVm.currentStaticBoard.link);
        // if board not in list
      } else {
        staticBoardVm.errorMessage.boardNotFound = true;
        gmService.addMessage("Magnet Dashboard not found", 'error');
      }
    }

    function callStaticDashboardInfoApi(dashboardLink) {
      if (dashboardLink) {
        $http.get(dashboardLink).then(function(response) {
          staticBoardVm.currentStaticBoard.widgetLinks = response.data.response.links;

          if (staticBoardVm.currentStaticBoard.widgetLinks !== null && staticBoardVm.currentStaticBoard.widgetLinks.length > 0) {
            getWidgetsForCurrentDashboard(staticBoardVm.currentStaticBoard.widgetLinks);
          }
        }, function(err) {
          console.log('call StaticDashboardInfoApi error', err);
        });
      }
    }

    function getWidgetsForCurrentDashboard(widgetLinksArray) {
      var widgetPromises = [];
      var widgetsObjectArr = [];

      widgetLinksArray.forEach(function(link, index) {
        widgetPromises.push($http.get(link));
        callDashboardWidgetApi(widgetPromises[index], widgetsObjectArr);
      });

      $q.all(widgetPromises).then(function(values) {
        var widgetsArr = _.sortBy(widgetsObjectArr, function(widget) {
          return widget.configuration.npsWidgetTypeId;
        }).reverse();
        staticBoardVm.currentStaticBoard.widgets = widgetsArr;
      });
    }

    function callDashboardWidgetApi(widgetPromise, widgetsObjectArr) {
      widgetPromise.then(function(response) {
        widgetsObjectArr.push(response.data.response);
      }, function(err) {
        console.log('call StaticDashboardWidgetApi error', err);
      });
    }
  }
]);
