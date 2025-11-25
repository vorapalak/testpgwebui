'use strict';

var boardNamingModule = angular.module('boardNamingModule', ['ui.router', 'boardModule']);

boardNamingModule.directive('boardNaming', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/board/board-naming/board-naming.html',
    scope: {
      'name': '=',
      'editable': '=',
      'newOrChange': '@'
    },
    controller: 'BoardNamingController',
    controllerAs: 'bnaming',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

boardNamingModule.controller('BoardNamingController', ['boardService', 'globalMessagesService', '$sessionStorage', 'dashboardApi',
                   function (boardService, gmService, $sessionStorage, dashboardApi){

  var bNaming = this;

  bNaming.errorMessage = {};
  bNaming.boardNameList = boardService.boardNameList();
  bNaming.boardName = angular.copy(bNaming.name);

  
  bNaming.setBoardNameCta =  function(boardForm, boardName){
    // if valid name, set name to boardName
    if(boardName != null){

      // is changed
      if(!angular.equals(boardName, bNaming.name)){
        
        // is not duplicate
        if(!isDuplicateBoardName(boardName)){

          if(bNaming.newOrChange === 'change'){
            
            updateBoardApi(boardName, $sessionStorage.userProfile.userId, $sessionStorage.accountSelected.accountId);

          }else{
            bNaming.name = boardName;
          }

        // is duplicate
        }else{
          bNaming.errorMessage.duplicateBoard = true;
        }

      // is not changed
      // keep the same name and close edit mode
      } else{
        bNaming.editable = false;
      }

    }

  };


  function isDuplicateBoardName(boardName){
    var valid = true;

    // if the entered boardName is NOT in the boardNameList
    if(boardService.boardNameListLowercase().indexOf(boardName.toLowerCase()) === -1){
      valid = false;
    }

    return valid;
  }


  function updateBoardApi(boardName, userId, accountId){

    var newboard = null;

    dashboardApi.update({
      "dashboardId": $sessionStorage.currentBoardId,
      "ownerUserId": userId,
      "ownerAccountId": accountId,
      // "dashboardTypeId": 1,
      // "parentDashboardId": 0,
      // "parentDashboardTypeId": 0,
      "name": boardName,
      // "description": "",
      // "Default": true,
      // "clonedBy": 0,
      // "clonedDate": new Date()
    })
      // if board save success
      .$promise.then(function(data){

        bNaming.name = boardName;
        // show success message
        gmService.addMessage("Dashboard has been successfully renamed.", 'success');

      // if board save failed
      }, function(error){
        console.log('error, could not update dashboard name');
        gmService.addMessage("An error occured while renaming dashboard. Please try again.", 'error');

      });
  }


}]);