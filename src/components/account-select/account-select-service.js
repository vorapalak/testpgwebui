'use strict';

accountSelectModule.factory('accountSelectService', [
  '$q',
  '$uibModal',
  '$sessionStorage',
  '$state',
  'globalMessagesService',
  'userProfileApi',
  'dashboardApi',
  'boardService',
  'staticDashboardApi',
  '$rootScope',
  function($q, $uibModal, $sessionStorage, $state, globalMessagesService,
    userProfileApi, dashboardApi, boardService, staticDashboardApi, $rootScope) {
    return {
      openModal: openModal,
      switchAccount: switchAccount,
      updateSession: updateSession
    };

    function openModal() {
      var modalInstance = $uibModal.open({
        backdrop: 'static',
        animation: true,
        keyboard: false,
        templateUrl: './components/account-select/account-select.html',
        controller: 'AccountSelectController',
        controllerAs: 'asVm'
      });

      return modalInstance.result;
    }

    function switchAccount(account) {
      if (account === null)
      {
        $state.go('board/error')
      }
      $sessionStorage.accountSelected = account;

      return $q.all({
        userProfile: loadUserProfile(account.accountId),
        dashboards: loadDashboards(account.accountId)
      }).then(
        function(result) {
          $sessionStorage.userProfile = result.userProfile;
          $sessionStorage.boards  = result.dashboards.dashboardInfo;

          if (result.userProfile.isMagnetAuthorized) {
            loadStaticBoards(account.accountId, result.userProfile.clientId);
          }
          else {
            $state.go('board/create')
          }
          return result;
        },
        function(error) {
          console.log('Error:', error);

          globalMessagesService.addMessage(
            "An error occured while loading the selected account. Please try again.",
            'error');
        }
      );
    }

    function updateSession(accountId) {
      return $q.all({
        userProfile: loadUserProfile(accountId),
        dashboards: loadDashboards(accountId)
      }).then(
        function(result) {
          $sessionStorage.userProfile = result.userProfile;
          $sessionStorage.boards  = result.dashboards.dashboardInfo;

          if (result.userProfile.isMagnetAuthorized) {
            loadStaticBoards(accountId, result.userProfile.clientId);
          }
          else {
            // $state.go('board/create')
            console.log('else loop')
          }
          return result;
        },
        function(error) {
          console.log('Error:', error);
        }
      );
    }

    function loadUserProfile(accountId) {
      return userProfileApi.get({
          accountId: accountId
        })
        .$promise.then(function(data) {
          return data.response;
        });
    }

    function loadDashboards(accountId) {
      return dashboardApi.dashboardGet({
          accountId: accountId
        })
        .$promise.then(function(data) {
          return data.response;
        });
    }

    function goToDefaultBoard() {
      var boardId = boardService.getDefaultBoard();

      if (boardId) {
        $state.go("board", { 'boardId': boardId });
      } else {
        goToCreateBoard();
      }
    }

    function goToCreateBoard() {
      $state.go("board/create");
    }

    function loadStaticBoards(accountId, clientId) {
      staticDashboardApi.staticDashboardListGet({
          accountId: accountId,
          clientId: clientId
        })
        .$promise.then(function(data) {
            $sessionStorage.staticBoards = data.response.npsDashboardTypes;
            $rootScope.$broadcast('nps-menu-ready');
            $state.go('staticBoard', { 'dashboardTypeId': 2 }, {reload: true});
          },
          function(error) {
            console.log('An error occured while loading the Static Dashboards.');
          });
    }
  }
]);