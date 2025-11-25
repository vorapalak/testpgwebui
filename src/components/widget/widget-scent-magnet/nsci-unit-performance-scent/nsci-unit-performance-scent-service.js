'use strict';

angular.module('nsciUnitPerfScentModule').factory('nsciUnitPerfScentService', [function(){

  var nsciUnitPerfScentService = {};

  nsciUnitPerfScentService.resetSelection = function() {
  	nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared = {
      "widgetTypeId": 0,
      "benchmark"   : {},
      "unitType"    : {},
      "units"       : [],
      "measure"     : {}
    };
    nsciUnitPerfScentService.prevMetricSelected = null;
    nsciUnitPerfScentService.prevBenchmarkSelected = null;            
    nsciUnitPerfScentService.prevUnitTypeSelected = null;
    nsciUnitPerfScentService.prevUnitList = null;
    nsciUnitPerfScentService.prevUnitSelected = null;
    nsciUnitPerfScentService.prevMeasureSelected = null;      
  }

  return nsciUnitPerfScentService;
  
}]);