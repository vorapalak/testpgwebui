describe('board-service', function(){
  beforeEach(
    module('boardModule', function($provide){
      $provide.value('$sessionStorage', { boards: [{dashboardId: 3}, {dashboardId: 1}, {dashboardId: 2}]}); 
    })
  );


  it('should return list of boards', inject(function(boardService){
    expect(boardService).toBeDefined();
    expect(boardService.boardIdList()).toEqual([3,1,2]);
  }));
});