'use strict';

angular.module('nurseSatisfactionRadialScentModule').factory('nurseSatisfactionRadialScentService', [function(){

  var nurseSatisfactionRadialScentService = {};  

  nurseSatisfactionRadialScentService.resetSelection = function() {
    nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared = {
      "widgetTypeId"  : 0,
      "metric"        : {},
      "benchmark"     : {}      
    };  
    nurseSatisfactionRadialScentService.prevMetricSelected = null; 
    nurseSatisfactionRadialScentService.prevBenchmarkSelected = null;      
  }

  return nurseSatisfactionRadialScentService;
  
}]);