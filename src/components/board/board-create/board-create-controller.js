'use strict';

boardModule.controller('BoardCreateController', ['$sessionStorage', '$rootScope', 'apiFactory', 'dashboardApi', '$state', '$scope', 'boardService', 'globalMessagesService',
                                        function($sessionStorage, $rootScope, apiFactory, dashboardApi, $state, $scope, boardService, gmService){

  // Go back to app if not logged in
  if( typeof $sessionStorage.token === 'undefined' ){
    $state.go("login");
  }
 

  $rootScope.pageTitle = "Create Dashboard - Press Ganey Online";
  $rootScope.pageClass = "dashboard";  

  var boardVm = this;

  $scope.$watch('boardVm.newBoardName', function(newBoardName) {

    if(newBoardName != null){
      callBoardSaveApi(newBoardName, $sessionStorage.userProfile.userId, $sessionStorage.accountSelected.accountId);
    }

  }, false);


  function goToBoard(newBoardId){
    $state.go("board", { 'boardId' :  newBoardId});
  };


  function callBoardSaveApi(boardName, userId, accountId){

    console.log('callBoardSaveApi attempting to call');

    var newboard = null;

    dashboardApi.save({
      "dashboardId": 0,
      "ownerUserId": userId,
      "ownerAccountId": accountId,
      "dashboardTypeId": 1,
      "parentDashboardId": 0,
      "parentDashboardTypeId": 0,
      "name": boardName,
      "description": "",
      "Default": true,
      "clonedBy": 0,
      "clonedDate": new Date()
    })
      // if board save success
      .$promise.then(function(data){
        console.log('success callBoardSaveApi attempting to call');
        // add new board to board list
        newboard = data.response;
        newboard.widgets = [];
        $sessionStorage.boards.push(newboard);

        // show success message
        gmService.addMessage("Congratulations! You've created your new Dashboard. You can now add widgets to customize your dashboard.", 'success');

        // go to the new board
        goToBoard(newboard.dashboardId);


      // if board save failed
      }, function(error){
        console.log('fail callBoardSaveApi attempting to call');

        console.log('error, could not create dashboard');
        gmService.addMessage("An error occured while creating dashboard. Please try again.", 'error');

      });
  }


}]);
