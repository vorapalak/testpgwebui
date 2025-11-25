describe('board-naming', function(){
  var controller;

  // Inject Module
  beforeEach(module('boardNamingModule', function($provide){
    // Setup Mock Services that are needed by that particular controller we are going to test below
    $provide.service('boardService', function(){
      this.boardNameList = jasmine.createSpy('boardNameList');
      this.boardNameListLowercase = function(){ return ['name', 'dashboard name2']; };
    });
    $provide.value('globalMessagesService', {});
    $provide.value('$sessionStorage', {});
    $provide.value('dashboardApi', {});
  }));


  beforeEach(inject(function(_$rootScope_, _$controller_){
    // Mock for Isolate Scope
    var data = {
      name:'testName',
      editable: 'true',
      newOrChange:'new'
    };

    var scope = _$rootScope_.$new();

    controller = 
      _$controller_('BoardNamingController', {
        '$scope': scope
      },data); 
  }));


  it('should have isolate scopes defined', function(){
    expect(controller.name).toBeDefined();
    expect(controller.editable).toBeDefined();
    expect(controller.newOrChange).toBeDefined();
  });

  it('should change name', function(){
    controller.setBoardNameCta({}, 'EnteredName');
    expect(controller.name).toBe('EnteredName');

  });

});