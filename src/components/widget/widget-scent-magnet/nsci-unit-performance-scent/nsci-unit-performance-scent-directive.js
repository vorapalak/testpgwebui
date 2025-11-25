'use strict';

angular.module('nsciUnitPerfScentModule').directive('nsciUnitPerfScent', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nsci-unit-performance-scent/nsci-unit-performance-scent.html',
    scope: {
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'NsciUnitPerfScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('nsciUnitPerfScentModule').controller('NsciUnitPerfScentController', [
  '$scope', 
  '$state', 
  '$sessionStorage',
  'ivhTreeviewMgr',
  'nsciUnitPerfScentService',
  'benchmarkMetricTypeService',
  'benchmarkPeergroupService',
  'measureService',
  'unitTypeUnitService',
  'magnetSoiFooterService',
  function(
     $scope, 
     $state, 
     $sessionStorage,
     ivhTreeviewMgr,
     nsciUnitPerfScentService,
     benchmarkMetricTypeService,
     benchmarkPeergroupService,
     measureService,
     unitTypeUnitService,
     magnetSoiFooterService 
  ) {

  var vm = this;

  vm.nsciUnitPerfScentService = nsciUnitPerfScentService;
  vm.nsciUnitPerfScentService.resetSelection(); 
  
  vm.showNsciUnitPerfMagnetFooter = false;

  $scope.$on('magnet-benchmark-selection-changed', function(event, benchmarkPeergroupService) {
    if (benchmarkPeergroupService.widgetTypeId == 8) {
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
      enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
    }      
  });

  $scope.$on('nsci-unit-perf-metric-type-selection-changed', function(event, benchmarkMetricTypeService) {
    if (benchmarkMetricTypeService.widgetTypeId == 8) {
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.metric = benchmarkMetricTypeService.metricSelected;
      enableDisableConfirmButton(benchmarkMetricTypeService.widgetTypeId);
    }
  });

  $scope.$on('magnet-measure-selection-changed', function(event, measureService) {
    nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.measure = measureService.measureSelected;
    enableDisableConfirmButton(vm.npsWidgetTypeId);
  });

   $scope.$on('magnet-unit-type-units-selection-changed', function(event, unitTypeUnitService) {
    if (unitTypeUnitService.widgetTypeId == 8) {      
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId = unitTypeUnitService.widgetTypeId;
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.unitType = unitTypeUnitService.unitTypeSelected;
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.units = unitTypeUnitService.unitTypeSelected.unitSelected;
      enableDisableConfirmButton(unitTypeUnitService.widgetTypeId);       
    }
  });

  function enableDisableConfirmButton(npsWidgetTypeId) {
    if (npsWidgetTypeId == 8) {
      if (  benchmarkMetricTypeService.metricSelected
            && benchmarkPeergroupService.benchmarkSelected 
            && unitTypeUnitService.unitTypeSelected 
            && typeof unitTypeUnitService.unitTypeSelected.unitSelected !== 'undefined' && unitTypeUnitService.unitTypeSelected.unitSelected !== null && unitTypeUnitService.unitTypeSelected.unitSelected.length > 0 
            && measureService.measureSelected ) {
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
    if (vm.npsWidgetTypeId == 8)
      showHideMagnetFooter();
  }, true);

  vm.benchmarkPeergroupService = benchmarkPeergroupService;
  var unregisterBenchmarkWatcher = $scope.$watch('vm.benchmarkPeergroupService.benchmarkList', function(newValue){
    if (vm.npsWidgetTypeId == 8)
      showHideMagnetFooter();
  }, true);

  vm.measureService = measureService;
  var unregisterMeasureWatcher = $scope.$watch('vm.measureService.measureList', function(newValue){
    showHideMagnetFooter();
  }, true);

  vm.unitTypeUnitService = unitTypeUnitService;
  var unregisterUnitTypeWatcher = $scope.$watch('vm.unitTypeUnitService.unitTypeList', function(newValue){
    if (vm.npsWidgetTypeId == 8)
      showHideMagnetFooter();
  }, true);

  var unregisterUnitTypeUnitWatcher = $scope.$watch('vm.unitTypeUnitService.unitList', function(newValue){
    if (vm.npsWidgetTypeId == 8)
      showHideMagnetFooter();
  }, true);

  // Logic to show or hide magnet footer
  function showHideMagnetFooter(){    
    if ( benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkList && measureService.measureList && unitTypeUnitService.unitTypeList && unitTypeUnitService.unitList ) {
      vm.showNsciUnitPerfMagnetFooter = true;
      unregisterMetricWatcher();
      unregisterBenchmarkWatcher();
      unregisterMeasureWatcher();
      unregisterUnitTypeWatcher();
      unregisterUnitTypeUnitWatcher();
    }
  }
}]);