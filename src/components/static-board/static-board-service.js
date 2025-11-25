'use strict';

angular.module('staticBoardModule').factory('staticBoardService', [
    '$sessionStorage',
    function(
        $sessionStorage
    ) {
        var staticBoardService = {};

        staticBoardService.boardIdList = function() {
            return boardIdList($sessionStorage.staticBoards);
        };

        staticBoardService.getBoardFromId = function(boardTypeId) {
            return getBoardFromId(boardTypeId, $sessionStorage.staticBoards);
        };

        function boardIdList(allBoards) {
            var boardIdList = [];
            allBoards.forEach(function(item) {
                boardIdList.push(item.dashboardTypeId);
            });

            return boardIdList;
        }

        function getBoardFromId(boardTypeId, allBoards) {
            var board = false;

            allBoards.some(function(item) {
                if (item.dashboardTypeId === boardTypeId) {
                    board = item;
                    return true; // break loop
                } else {
                    return false; // continue loop
                }
            });

            return board;
        }

        return staticBoardService;
    }
]);
