describe('service: measureService', function() {
	var measureService;

	beforeEach(module('fieldMeasureModule'));

	beforeEach(inject(function(_measureService_) {
  	measureService = _measureService_;
	}));

  	it('measureService/should reset selections', function() {
    	expect(measureService).toBeDefined();
    	measureService.resetSelection()
   	 	expect(measureService.measureList).toBeNull();
   	 	expect(measureService.measureSelected).toBeNull();
 	});

});