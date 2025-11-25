describe('service: unitTypeUnitService', function() {
	var unitTypeUnitService;

	beforeEach(module('fieldUnitTypeUnitModule'));

	beforeEach(inject(function(_unitTypeUnitService_) {
  	unitTypeUnitService = _unitTypeUnitService_;
	}));

  	it('unitTypeUnitService/should reset selections', function() {
    	expect(unitTypeUnitService).toBeDefined();
    	unitTypeUnitService.resetSelection()
   	 	expect(unitTypeUnitService.unitTypeChanged).toBe(false);
   	 	expect(unitTypeUnitService.unitTypeList).toBeNull();
      expect(unitTypeUnitService.unitTypeSelected).toBeNull();
      expect(unitTypeUnitService.unitList).toBeNull();
      expect(unitTypeUnitService.unitSelected).toBeNull();
      expect(unitTypeUnitService.widgetTypeId).toBeNull();
 	});

});