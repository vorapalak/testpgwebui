describe('service: unitService', function() {
	var unitService;

	beforeEach(module('fieldUnitModule'));

	beforeEach(inject(function(_unitService_) {
  	unitService = _unitService_;
	}));

  	it('unitService/should reset selections', function() {
    	expect(unitService).toBeDefined();
    	unitService.resetSelection()
   	 	expect(unitService.unitList).toBeNull();
   	 	expect(unitService.unitSelected).toBeNull();
 	});

});