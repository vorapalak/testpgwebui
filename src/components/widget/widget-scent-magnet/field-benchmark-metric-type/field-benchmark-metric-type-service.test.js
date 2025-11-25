describe('service: benchmarkMetricTypeService', function() {
	var benchmarkMetricTypeService;

	beforeEach(module('fieldBenchmarkMetricTypeModule'));

  	beforeEach(inject(function(_benchmarkMetricTypeService_) {
    	benchmarkMetricTypeService = _benchmarkMetricTypeService_;
  	}));

  	it('benchmarkMetricTypeService/should reset selections', function() {
    	expect(benchmarkMetricTypeService).toBeDefined();
    	benchmarkMetricTypeService.resetSelection()
   	 	expect(benchmarkMetricTypeService.metricSelected).toBeNull();
   	 	expect(benchmarkMetricTypeService.widgetTypeId).toBeNull();
      expect(benchmarkMetricTypeService.metricChanged).toBe(false);
 	});

});