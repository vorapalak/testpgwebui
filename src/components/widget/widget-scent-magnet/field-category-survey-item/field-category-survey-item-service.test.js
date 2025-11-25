describe('service: categorySurveyItemService', function() {
	var categorySurveyItemService;

	beforeEach(module('fieldCategorySurveyItemModule'));

  	beforeEach(inject(function(_categorySurveyItemService_) {
    	categorySurveyItemService = _categorySurveyItemService_;
  	}));

  	it('categorySurveyItemService/should reset selections', function() {
    	expect(categorySurveyItemService).toBeDefined();
    	categorySurveyItemService.resetSelection()
   	 	expect(categorySurveyItemService.categoryList).toBeNull();
   	 	expect(categorySurveyItemService.categorySelected).toBeNull();
      expect(categorySurveyItemService.categoryChanged).toBe(false);
 	});

});