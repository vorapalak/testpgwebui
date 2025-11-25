describe('service: anccCategoryService', function() {
	var anccCategoryService;

	beforeEach(module('fieldAnccCategoryModule'));

  	beforeEach(inject(function(_anccCategoryService_) {
    	anccCategoryService = _anccCategoryService_;
  	}));

  	it('anccCategoryService/should reset selections', function() {
    	expect(anccCategoryService).toBeDefined();
    	anccCategoryService.resetSelection()
   	 	expect(anccCategoryService.anccCategoryList).toBeNull();
   	 	expect(anccCategoryService.anccCategorySelected).toBeNull();
 	});

});