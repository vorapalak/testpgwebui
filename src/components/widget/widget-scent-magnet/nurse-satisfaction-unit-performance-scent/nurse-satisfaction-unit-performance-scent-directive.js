'use strict';

angular.module('nurseSatisfactionUnitPerfScentModule').directive('nurseSatisfactionUnitPerfScent', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nurse-satisfaction-unit-performance-scent/nurse-satisfaction-unit-performance-scent.html',
    scope: {
      'property': '=',
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'NurseSatisfactionUnitPerfScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('nurseSatisfactionUnitPerfScentModule').controller('NurseSatisfactionUnitPerfScentController', [
 '$scope', 
 '$state', 
 '$sessionStorage', 
 'ivhTreeviewMgr',
 'nurseSatisfactionUnitPerfScentService',
 'benchmarkMetricTypeService',
 'benchmarkPeergroupService',
 'anccCategoryService',
 'unitTypeUnitService',
 'magnetSoiFooterService',
  function(
    $scope, 
    $state, 
    $sessionStorage, 
    ivhTreeviewMgr,
    nurseSatisfactionUnitPerfScentService,
    benchmarkMetricTypeService,
    benchmarkPeergroupService,
    anccCategoryService,
    unitTypeUnitService,
    magnetSoiFooterService 
  ) {

  var vm = this;

  vm.nurseSatisfactionUnitPerfScentService = nurseSatisfactionUnitPerfScentService;
  vm.nurseSatisfactionUnitPerfScentService.resetSelection();
  vm.showNsatUnitPerfMagnetFooter = false;

  $scope.$on('magnet-benchmark-selection-changed', function(event, benchmarkPeergroupService) {
    if (benchmarkPeergroupService.widgetTypeId == 10) {
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
      enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
    }      
  });  

  $scope.$on('magnet-ancc-categories-selection-changed', function(event, anccCategoryService) {
    nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.categories = anccCategoryService.anccCategorySelected;
    enableDisableConfirmButton(vm.npsWidgetTypeId);
  });  

  $scope.$on('nsat-unit-perf-metric-type-selection-changed', function(event, benchmarkMetricTypeService) {
    if (benchmarkMetricTypeService.widgetTypeId == 10) {
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.metric = benchmarkMetricTypeService.metricSelected;
      enableDisableConfirmButton(benchmarkMetricTypeService.widgetTypeId);
     }
  });  

  $scope.$on('magnet-unit-type-units-selection-changed', function(event, unitTypeUnitService) {
    if (unitTypeUnitService.widgetTypeId == 10) {      
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId = unitTypeUnitService.widgetTypeId;
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.unitType = unitTypeUnitService.unitTypeSelected;
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.units = unitTypeUnitService.unitTypeSelected.unitSelected;
      enableDisableConfirmButton(unitTypeUnitService.widgetTypeId);       
    }
  });  

  function enableDisableConfirmButton(npsWidgetTypeId) {
    if (npsWidgetTypeId == 10) {
      if ( benchmarkMetricTypeService.metricSelected
           && benchmarkPeergroupService.benchmarkSelected 
           && unitTypeUnitService.unitTypeSelected 
           && typeof unitTypeUnitService.unitTypeSelected.unitSelected !== 'undefined' && unitTypeUnitService.unitTypeSelected.unitSelected !== null && unitTypeUnitService.unitTypeSelected.unitSelected.length > 0 
           && typeof anccCategoryService.anccCategorySelected !== 'undefined' && anccCategoryService.anccCategorySelected !== null && anccCategoryService.anccCategorySelected.length > 0 ) {
           magnetSoiFooterService.submit = true;
           magnetSoiFooterService.cancel = true;
      } 
      else{
           magnetSoiFooterService.submit = false;
           magnetSoiFooterService.cancel = true;
      }
      $scope.$broadcast('magnet-footer-service-changed', npsWidgetTypeId);
    }  
  }

  vm.benchmarkMetricTypeService = benchmarkMetricTypeService;  
  var unregisterMetricWatcher = $scope.$watch('vm.benchmarkMetricTypeService.metricSelected', function(newValue){
    if (vm.npsWidgetTypeId == 10)
      showHideMagnetFooter();
  }, true);

  vm.benchmarkPeergroupService = benchmarkPeergroupService;
  var unregisterBenchmarkWatcher = $scope.$watch('vm.benchmarkPeergroupService.benchmarkList', function(newValue){
    if (vm.npsWidgetTypeId == 10)
      showHideMagnetFooter();
  }, true);

  vm.anccCategoryService = anccCategoryService;
  var unregisterAnccCategoryWatcher = $scope.$watch('vm.anccCategoryService.anccCategoryList', function(newValue){
    showHideMagnetFooter();
  }, true);

  vm.unitTypeUnitService = unitTypeUnitService;
  var unregisterUnitTypeWatcher = $scope.$watch('vm.unitTypeUnitService.unitTypeList', function(newValue){
    if (vm.npsWidgetTypeId == 10)
      showHideMagnetFooter();
  }, true);

  var unregisterUnitTypeUnitWatcher = $scope.$watch('vm.unitTypeUnitService.unitList', function(newValue){
    if (vm.npsWidgetTypeId == 10)
      showHideMagnetFooter();
  }, true);

  // Logic to show or hide magnet footer
  function showHideMagnetFooter(){    
    if ( benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkList && anccCategoryService.anccCategoryList && unitTypeUnitService.unitTypeList && unitTypeUnitService.unitList ) {
      vm.showNsatUnitPerfMagnetFooter = true;
      unregisterMetricWatcher();
      unregisterBenchmarkWatcher();
      unregisterAnccCategoryWatcher();
      unregisterUnitTypeWatcher();
      unregisterUnitTypeUnitWatcher();
    }
  }
}]);