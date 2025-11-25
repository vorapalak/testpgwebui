'use strict';

angular.module(
  'nsatEngagementRadialScentModule').factory(
    'nsatEngagementRadialScentService', [
    function () {
      var nsatEngagementRadialScentService = {};

      nsatEngagementRadialScentService.resetSelection = function () {
        nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared = {
          "widgetTypeId": 0,
          "benchmark": {},
          "nurseRole": {}
        };
        nsatEngagementRadialScentService.prevBenchmarkSelected = null;
        nsatEngagementRadialScentService.prevRoleSelected = null;
      }

      return nsatEngagementRadialScentService;
    }]);