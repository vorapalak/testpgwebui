'use strict';

angular.module('nsatEngagementUnitPerfScentModule').factory('nsatEngagementUnitPerfScentService', [function(){

  var nsatEngagementUnitPerfScentService = {};  

  nsatEngagementUnitPerfScentService.resetSelection = function() {
  	nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared = {
      "widgetTypeId": 0,
      "benchmark"   : {},
      "units"       : [],
      "categories"  : [],
      "nurseRole":    {},
      "hierarchyTypeKey": 0
    };
    nsatEngagementUnitPerfScentService.prevBenchmarkSelected = null;
    nsatEngagementUnitPerfScentService.prevUnitSelected = null; 
    nsatEngagementUnitPerfScentService.prevAnccCategorySelected = null;
    nsatEngagementUnitPerfScentService.prevRoleSelected =null;
  }

  return nsatEngagementUnitPerfScentService;
}]);