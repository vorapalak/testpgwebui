'use strict';

boardModule.controller('BoardViewController', ['$rootScope', 'globalMessagesService', 'dashboardApi', '$uibModal', 'apiFactory', '$state', '$scope', 'boardService', 'wizardContainerService', '$http', '$sessionStorage', '$q',
    function($rootScope, gmService, dashboardApi, $uibModal, apiFactory, $state, $scope, boardService, wizardContainerService, $http, $sessionStorage, $q) {

        // Go back to app if not logged in
        if (typeof $sessionStorage.token === 'undefined') {
            $state.go("login");
        }

        $rootScope.pageTitle = "Dashboard - Press Ganey Online";
        $rootScope.pageClass = "board";

        var boardVm = this;
        var boardId = parseInt($state.params.boardId);

        var currentBoard = null;
        boardVm.currentBoard = currentBoard;
        boardVm.currentBoardElement = 0;

        boardVm.toolbar = true;
        boardVm.errorMessage = {};

    

        // Toggling Widget Create View.
        boardVm.widgetCreateShow = false;
        wizardContainerService.show = false;
        boardVm.wizardContainerService = wizardContainerService;
        $scope.$watch('boardVm.wizardContainerService', function() {
            boardVm.widgetCreateShow = wizardContainerService.show;
        }, true);

        boardVm.widgetCreateToggleView = function() {
            wizardContainerService.toggleView();
        }

        // Toggle Board Naming View
        $scope.$watch('boardVm.currentBoard.name', function(newBoardName) {
            $rootScope.pageTitle = boardVm.currentBoard.name + ' - Press Ganey Online';
            boardVm.boardNameEditable = false;
        }, false);

        // Gridster configuration
        $scope.gridsterOpts = {
            columns: 3, // the width of the grid, in columns
            pushing: true, // whether to push other items out of the way on move or resize
            floating: true, // whether to automatically float items up so they stack (you can temporarily disable if you are adding unsorted items with ng-repeat)
            swapping: false, // whether or not to have items of the same size switch places instead of pushing down if they are the same size
            width: 'auto', // can be an integer or 'auto'. 'auto' scales gridster to be the full width of its containing element
            colWidth: 'auto', // can be an integer or 'auto'.  'auto' uses the pixel width of the element divided by 'columns'
            rowHeight: '30', // can be an integer or 'match'.  Match uses the colWidth, giving you square widgets.
            margins: [10, 10], // the pixel distance between each widget
            outerMargin: true, // whether margins apply to outer edges of the grid
            isMobile: false, // stacks the grid items if true
            mobileBreakPoint: 600, // if the screen is not wider that this, remove the grid layout and stack the items
            mobileModeEnabled: true, // whether or not to toggle mobile mode when screen width is less than mobileBreakPoint
            minColumns: 1, // the minimum columns the grid must have
            minRows: 2, // the minimum height of the grid, in rows
            maxRows: 999999999,
            defaultSizeX: 1, // the default width of a gridster item, if not specifed
            defaultSizeY: 1, // the default height of a gridster item, if not specified
            minSizeX: 1, // minimum column width of an item
            maxSizeX: 3, // maximum column width of an item
            minSizeY: 3, // minumum row height of an item
            maxSizeY: 999999999, // maximum row height of an item
            resizable: {
                enabled: false,
                handles: ['n', 'e', 's', 'w', 'ne', 'se', 'sw', 'nw'],
                //handles: [ 'e','w'],
                start: function(event, $element, widget) {}, // optional callback fired when resize is started,
                resize: function(event, $element, widget) {}, // optional callback fired when item is resized,
                stop: function(event, $element, widget) {} // optional callback fired when item is finished resizing
            },
            draggable: {
                enabled: true, // whether dragging items is supported
                handle: '.drag-control', // optional selector for resize handle
                start: function(event, $element, widget) {}, // optional callback fired when drag is started,
                drag: function(event, $element, widget) {}, // optional callback fired when item is moved,
                stop: function(event, $element, widget) {} // optional callback fired when item is finished dragging
            }
        };


        checkAndGetCurrentBoard(boardId);
        function checkAndGetCurrentBoard(dashboardId) {
            // if board found
            if (boardService.boardIdList().indexOf(dashboardId) > -1) {

                currentBoard = boardService.getBoardFromId(dashboardId);
                boardVm.currentBoard = currentBoard;

                callDashboardInfoApi(currentBoard.link);

                // currentBoardId stored to be used by other controllers
                $sessionStorage.currentBoardId = currentBoard.dashboardId;

            // if board not in list
            } else {
                boardVm.errorMessage.boardNotFound = true;
                gmService.addMessage("Dashboard not found", 'error');

                $state.go('board/create');
            }
        }


        function callDashboardInfoApi(dashboardLink) {

            currentBoard.widgets = [];

            if (dashboardLink) {
                $http.get(dashboardLink).then(function(response) {
                    currentBoard.widgetLinks = response.data.response.links;
                    currentBoard.widgets = [];

                    if (currentBoard.widgetLinks !== null && currentBoard.widgetLinks.length > 0) {
                        getWidgetsForCurrentDashboard(currentBoard.widgetLinks);
                    }
                }, function(err) {

                    console.log('callDashboardInfoApi error', err);

                })
            }
        }

        function getWidgetsForCurrentDashboard(widgetLinksArray) {
            var widgetPromises = [];
            var widgetsObjectArr = [];

            widgetLinksArray.forEach(function(link, index) {

                widgetPromises.push( $http.get(link) );

                callDashboardWidgetApi( widgetPromises[index] , widgetsObjectArr);
            
            });

            $q.all(widgetPromises).then(function(values){
                currentBoard.widgets = widgetsObjectArr;
            })
        }


        function callDashboardWidgetApi(widgetPromise, widgetsObjectArr) {

            widgetPromise.then(function(response) {
                // currentBoard.widgets.push(response.data.response);
                widgetsObjectArr.push(response.data.response);

            }, function(err) {
                console.log('callDashboardWidgetApi error', err);
            });
        }


        function updateWidgetLayoutApi(widgetId, rowStart, columnStart, rowSpan, columnSpan){
            dashboardApi.dashboardWidgetUpdate({
                "DashboardId"   : boardVm.currentBoard.dashboardId,
                "WidgetId"      : widgetId,
                "RowStart"      : rowStart,
                "ColumnStart"   : columnStart,
                "RowSpan"       : rowSpan,
                "ColumnSpan"    : columnSpan
            })
                .$promise.then(function(){
                  
                },
                function(){
                    console.log('failure');
                });

        }

        // Watch layout object only
        $scope.$watch('boardVm.currentBoard.widgets', 
            function(newWidgetValue, oldWidgetValue){

                newWidgetValue.forEach(function(item, index){
                    if( 
                        oldWidgetValue.length> 0
                        && typeof oldWidgetValue[index] !== 'undefined'
                        && !angular.equals(item.layout, oldWidgetValue[index].layout)
                      ){

                        updateWidgetLayoutApi(
                            item.configuration.widgetId,
                            item.layout.rowStart,
                            item.layout.columnStart,
                            item.layout.rowSpan,
                            item.layout.columnSpan
                        );
                    }
                });
            },
        true);


        // Delete Dashbaord
        boardVm.deleteConfirmCta = function() {
            deleteModalOpen();
        }


        function deleteModalOpen(size) {
            // Create Delete Wizard Modal Instance and open it;
            var modalInstance = $uibModal.open({
                animation: true,
                templateUrl: './components/board/board-delete-confirm/board-delete-confirm.html',
                controller: 'BoardDeleteConfirmController',
                controllerAs: 'vm',
                resolve: {
                    boardName: function() {
                        return currentBoard.name;
                    }
                }
            });

            modalInstance.result
                // When modal okayed, do this
                .then(function() {

                    callDashboardDeleteApi(currentBoard.dashboardId);

                    // when modal canceled, or closed
                }, function() {

                    console.log('Modal dismissed at: ' + new Date());

                });
        }


        function callDashboardDeleteApi(boardId) {
            dashboardApi.delete({
                    dashboardId: boardId
                })
                .$promise.then(function(data) {

                   
                    gmService.addMessage("Dashboard has been successfully deleted", 'success');

                    if (data.response.successful) {
                        boardService.deleteBoard(boardId);
                        goToCreateBoard();
                    } else {
                        gmService.addMessage("An error occured while deleting dashboard. Please try again.", 'error');
                    }


                }, function(error) {

                    console.log('callDashboardDeleteApi error', error);
                    gmService.addMessage("An error occured while deleting dashboard. Please try again.", 'error');

                });
        }


        function goToCreateBoard() {
            $state.go("board/create");
        }


    }
]);