'use strict';

angular.module('nsatEngagementRadialScentModule').directive('nsatEngagementRadialScent', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nsat-engagement-radial-scent/nsat-engagement-radial-scent.html',
    scope: {
      'property': '=',
      'npsWidgetId': '@', 
      'npsWidgetTypeId': '@',    
      'widgetDetail': '='
    },
    controller: 'NsatEngagementRadialScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: function(scope, elem, attrs) {
    }
  }
}]);

angular.module('nsatEngagementRadialScentModule').controller('NsatEngagementRadialScentController', [
  '$scope', 
  '$state', 
  '$sessionStorage', 
  'nsatEngagementRadialScentService',
  'benchmarkPeergroupService',
  'nurserolesservice',
  'magnetSoiFooterService', 
  function(
      $scope, 
      $state, 
      $sessionStorage, 
      nsatEngagementRadialScentService,
      benchmarkPeergroupService,
      nurserolesservice,
      magnetSoiFooterService
  ) {

  var vm = this;
  var nurseHierarchyTypeKey = 2;

  vm.nsatEngagementRadialScentService = nsatEngagementRadialScentService;
  vm.nsatEngagementRadialScentService.resetSelection();
  vm.showNsatEngagementRadialMagnetFooter = false;
  vm.showNsatEngagementRolesDropdown = true;




  $scope.$on('magnet-benchmark-selection-changed', function(event, benchmarkPeergroupService) {
      if (benchmarkPeergroupService.widgetTypeId == 13) {
        nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
        nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
        enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
      }      
  }); 

  $scope.$on('magnet-role-selection-changed', function(event, nurserolesservice) {
    if (nurserolesservice.widgetTypeId == 13) {
      nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId = nurserolesservice.widgetTypeId;
      nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole = nurserolesservice.nurseRoleSelected;
      enableDisableConfirmButton(nurserolesservice.widgetTypeId);
    }      
  });
  
  function enableDisableConfirmButton(npsWidgetTypeId) {
    if (npsWidgetTypeId == 13) {
      if (benchmarkPeergroupService.benchmarkSelected || nurserolesservice.nurseRoleSelected) {
           magnetSoiFooterService.submit = true;
           magnetSoiFooterService.cancel = true;
      } 
      else {
           magnetSoiFooterService.submit = false;
           magnetSoiFooterService.cancel = true;
      }
      $scope.$broadcast('magnet-footer-service-changed', npsWidgetTypeId);
    }  
  }

  vm.benchmarkPeergroupService = benchmarkPeergroupService;
  var unregisterBenchmarkWatcher = $scope.$watch('vm.benchmarkPeergroupService.benchmarkList', function(newValue){
    if (vm.npsWidgetTypeId == 13)
      showHideMagnetFooter();
  }, true);

  // Logic to show or hide magnet footer
  function showHideMagnetFooter(){    
    if ( benchmarkPeergroupService.benchmarkList ) {
      vm.showNsatEngagementRadialMagnetFooter = true;
      unregisterBenchmarkWatcher();
    }
  }

  // Logic to show or hide roles dropdown
  vm.showRolesDropdown = function() {
    if (vm.widgetDetail.nsEngHierarchyTypeKey === nurseHierarchyTypeKey) {
        return false;
    }

    return true;
  }
}]);