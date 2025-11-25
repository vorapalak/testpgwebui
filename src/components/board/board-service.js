'use strict';

boardModule.factory('boardService', ['$sessionStorage', function($sessionStorage){
  var boardService = {};

  boardService.getDefaultBoard = function(){
    return getDefaultBoard($sessionStorage.boards);
  };

  boardService.boardIdList = function(){
    return boardIdList($sessionStorage.boards);
  };

  boardService.boardNameList = function(){
    return boardNameList($sessionStorage.boards);
  };

  boardService.boardNameListLowercase = function(){
    return boardNameListLowercase($sessionStorage.boards);
  };

  boardService.getBoardFromId = function(boardId){
    return getBoardFromId(boardId, $sessionStorage.boards);
  };

  boardService.getWidgetNameListInBoard = function(boardId){
    return getWidgetNameListInBoard(boardId, $sessionStorage.boards);
  }

  boardService.getWidgetNameListLowercaseInBoard = function(boardId){
    return getWidgetNameListLowercaseInBoard(boardId, $sessionStorage.boards);
  }

  boardService.deleteBoard = function(boardId){
    $sessionStorage.boards = _.without($sessionStorage.boards, _.findWhere($sessionStorage.boards, {'dashboardId': boardId}));
  }

  boardService.deleteWidget = function(widgetId, boardId){

    var boardObj = _.findWhere( $sessionStorage.boards, {'dashboardId': boardId});

    var widgetToRemove = _.filter(boardObj.widgets,  { 'configuration': {'widgetId': widgetId}} );
    var widgetToRemove = _.filter(boardObj.widgets,  function(widget){
      return widget.configuration.widgetId === widgetId;
    });

    var widgetToRemove = widgetToRemove[0];
    
    boardObj.widgets = _.without(boardObj.widgets, widgetToRemove);
  }


  function getDefaultBoard(allBoards){
    var defaultBoardId;

    defaultBoardId = (allBoards && allBoards[0])? allBoards[0].dashboardId : undefined;
    
    return defaultBoardId;
  }


  function boardIdList(allBoards){
    var boardIdList = [];
    allBoards.forEach(function(item){
      boardIdList.push(item.dashboardId);
    });

    return boardIdList;
  }


  function boardNameList(allBoards){
    var boardNameList = [];

    allBoards.forEach(function(item){
      boardNameList.push(item.name);
    });

    return boardNameList;
  }


  function boardNameListLowercase(allBoardsNames){
    var boardsNamesLowercase = [];
    
    allBoardsNames.forEach(function(item){
      boardsNamesLowercase.push(item.name.toLowerCase());
    });

    return boardsNamesLowercase;
  }


  function getBoardFromId(boardId, allBoards){
    var board = false;
    
    allBoards.some(function(item){
      if(item.dashboardId === boardId){
        board = item;
        return true; // break loop
      }else{
        return false; // continue loop
      }
    });

    return board;
  }


  function getWidgetNameListInBoard(boardId, allBoards){
    var widgetsNamesInBoard = [];
    var board = getBoardFromId(boardId, allBoards);


    if(board){

      board.widgets.forEach(function(item){
        widgetsNamesInBoard.push(item.configuration.name);
      });

    }

    return widgetsNamesInBoard;
  }


  function getWidgetNameListLowercaseInBoard(boardId, allBoards){
    var widgetsNamesInBoard = [];
    var board = getBoardFromId(boardId, allBoards);

    board.widgets.forEach(function(item){
      widgetsNamesInBoard.push(item.configuration.name.toLowerCase());
    });

    return widgetsNamesInBoard;
  }

  return boardService;


}]);
