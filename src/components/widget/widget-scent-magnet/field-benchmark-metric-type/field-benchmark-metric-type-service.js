'use strict';

angular.module('fieldBenchmarkMetricTypeModule').factory('benchmarkMetricTypeService', [function(){
  
  var benchmarkMetricTypeService = {};

  benchmarkMetricTypeService.resetSelection = function(){
	  benchmarkMetricTypeService.metricSelected = null;
	  benchmarkMetricTypeService.widgetTypeId = null;
	  benchmarkMetricTypeService.metricChanged = false;     
  }

  return benchmarkMetricTypeService;
}]);