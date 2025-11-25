'use strict';

angular.module('nurseSatisfactionUnitPerfScentModule').factory('nurseSatisfactionUnitPerfScentService', [function(){

  var nurseSatisfactionUnitPerfScentService = {};  

  nurseSatisfactionUnitPerfScentService.resetSelection = function() {
  	nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared = {
      "widgetTypeId": 0,
      "metric"      : {},
      "benchmark"   : {},      
      "unitType"    : {},
      "units"       : [],
      "categories"  : []
    };
    nurseSatisfactionUnitPerfScentService.prevMetricSelected = null;
  	nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected = null;    
    nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected = null;
    nurseSatisfactionUnitPerfScentService.prevUnitList = null;
    nurseSatisfactionUnitPerfScentService.prevUnitSelected = null; 
    nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected = null;
  }

  return nurseSatisfactionUnitPerfScentService;
}]);