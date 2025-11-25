'use strict';

angular.module('nsatEngagementUnitPerfScentModule').directive('nsatEngagementUnitPerfScent', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nsat-engagement-unit-performance-scent/nsat-engagement-unit-performance-scent.html',
    scope: {
      'property': '=',
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'NsatEngagementUnitPerfScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('nsatEngagementUnitPerfScentModule').controller('NsatEngagementUnitPerfScentController', [
 '$scope', 
 '$sessionStorage',
 'nsatEngagementUnitPerfScentService',
 'benchmarkPeergroupService',
 'anccCategoryService',
 'unitSearchService',
 'magnetSoiFooterService',
 'nurserolesservice',
  function(
    $scope, 
    $sessionStorage, 
    nsatEngagementUnitPerfScentService,
    benchmarkPeergroupService,
    anccCategoryService,
    unitSearchService,
    magnetSoiFooterService,
    nurserolesservice
  ) {

  var vm = this;
  var nursingHierarchyTypeKey = 2;

  vm.nsatEngagementUnitPerfScentService = nsatEngagementUnitPerfScentService;
  vm.nsatEngagementUnitPerfScentService.resetSelection();
  vm.showNsatEngagementUnitPerfMagnetFooter = false;
  
  $scope.$on('magnet-benchmark-selection-changed', function(event, benchmarkPeergroupService) {
    if (benchmarkPeergroupService.widgetTypeId == 12) {
      nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
      nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
      vm.enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
    }      
  });  

  $scope.$on('magnet-role-selection-changed', function(event, nurserolesservice) {
    if (nurserolesservice.widgetTypeId == 12) {
      nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId = nurserolesservice.widgetTypeId;
      nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.nurseRole = nurserolesservice.nurseRoleSelected;
      vm.enableDisableConfirmButton(nurserolesservice.widgetTypeId);
    }      
  });

  $scope.$on('magnet-ancc-categories-selection-changed', function(event, anccCategoryService) {
    nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.categories = anccCategoryService.anccCategorySelected;
    vm.enableDisableConfirmButton(vm.npsWidgetTypeId);
  });

  $scope.$on('magnet-units-search-selection-changed', function(event, unitSearchService) {     
    nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.units = unitSearchService.unitSelected;
   vm.enableDisableConfirmButton(vm.npsWidgetTypeId);      
  });   

  vm.enableDisableConfirmButton = function(npsWidgetTypeId) {
    if (npsWidgetTypeId == 12) {
      if ( benchmarkPeergroupService.benchmarkSelected 
           && nurserolesservice.nurseRoleSelected         
           && typeof unitSearchService.unitSelected !== 'undefined' && unitSearchService.unitSelected !== null && unitSearchService.unitSelected.length > 0 
           && typeof anccCategoryService.anccCategorySelected !== 'undefined' && anccCategoryService.anccCategorySelected !== null && anccCategoryService.anccCategorySelected.length > 0 ) {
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
    if (vm.npsWidgetTypeId == 12)
      vm.showHideMagnetFooter();
  }, true);

  vm.anccCategoryService = anccCategoryService;
  var unregisterAnccCategoryWatcher = $scope.$watch('vm.anccCategoryService.anccCategoryList', function(newValue){
    vm.showHideMagnetFooter();
  }, true);

  vm.unitSearchService = unitSearchService;
  var unregisterUnitWatcher = $scope.$watch('vm.unitSearchService.unitList', function(newValue){
    if (vm.npsWidgetTypeId == 12)
      vm.showHideMagnetFooter();
  }, true);

  // Logic to show or hide magnet footer
  vm.showHideMagnetFooter = function() {    
    if ( benchmarkPeergroupService.benchmarkList && anccCategoryService.anccCategoryList && unitSearchService.unitList) {
      vm.showNsatEngagementUnitPerfMagnetFooter = true;
      unregisterBenchmarkWatcher();
      unregisterAnccCategoryWatcher();
      unregisterUnitWatcher();
    }
  }

  // Logic to show or hide roles dropdown  
  vm.showRolesDropdown = function() {
    // add value to service to be accessed by export
    // vm.nsatEngagementUnitPerfScentService.resetSelection();
    vm.nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.hierarchyTypeKey = vm.widgetDetail.nsEngHierarchyTypeKey;

    if (vm.widgetDetail.nsEngHierarchyTypeKey === nursingHierarchyTypeKey) {
        return false;
    }

    return true;
  }
}]);