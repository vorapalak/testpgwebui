describe('service: static-board-service ', function() {
	var staticBoardService,boardTypeId;


	beforeEach(module('staticBoardModule', function($provide) {
		$provide.value('$sessionStorage', { staticBoards: [	{dashboardTypeId: 2},{dashboardTypeId: 3},{dashboardTypeId: 4} ]})
	}));

	beforeEach(inject(function(_staticBoardService_){
    	staticBoardService = _staticBoardService_;

  	}));

	it('should return list of static-board-IDs', inject(function(staticBoardService,$sessionStorage) {
		expect(staticBoardService).toBeDefined();
		var allBoards = $sessionStorage.staticBoards;
		expect(staticBoardService.boardIdList(allBoards)).toEqual([2,3,4]);
	 }));

	it('should return board from board-ID', inject(function(staticBoardService,$sessionStorage) {
		expect(staticBoardService).toBeDefined();
		var allBoards = $sessionStorage.staticBoards;
		boardTypeId = 2;
		expect(staticBoardService.getBoardFromId(boardTypeId, allBoards)).toEqual({dashboardTypeId: 2});
	}));

});