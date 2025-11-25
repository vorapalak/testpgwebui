'use strict';

angular.module('nurseSatisfactionRadialScentModule').directive('nurseSatisfactionRadialScent', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nurse-satisfaction-radial-scent/nurse-satisfaction-radial-scent.html',
    scope: {
      'property': '=',
      'npsWidgetId': '@', 
      'npsWidgetTypeId': '@',    
      'widgetDetail': '='
    },
    controller: 'NurseSatisfactionRadialScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: function(scope, elem, attrs) {

    }
  }
}]);

angular.module('nurseSatisfactionRadialScentModule').controller('NurseSatisfactionRadialScentController', [
  '$scope', 
  '$state', 
  '$sessionStorage', 
  'nurseSatisfactionRadialScentService',
  'benchmarkMetricTypeService',
  'benchmarkPeergroupService',
  'magnetSoiFooterService', 
  function(
      $scope, 
      $state, 
      $sessionStorage, 
      nurseSatisfactionRadialScentService,
      benchmarkMetricTypeService,
      benchmarkPeergroupService,
      magnetSoiFooterService 
  ) {

  var vm = this;

  vm.nurseSatisfactionRadialScentService = nurseSatisfactionRadialScentService;
  vm.nurseSatisfactionRadialScentService.resetSelection();
  vm.showNsatRadialMagnetFooter = false;

  $scope.$on('magnet-benchmark-selection-changed', function(event, benchmarkPeergroupService) {
      if (benchmarkPeergroupService.widgetTypeId == 11) {
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
        enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
      }      
  });
  
  $scope.$on('nsat-radial-metric-type-selection-changed', function(event, benchmarkMetricTypeService) {
    if (benchmarkMetricTypeService.widgetTypeId == 11) {
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric = benchmarkMetricTypeService.metricSelected;
        enableDisableConfirmButton(benchmarkMetricTypeService.widgetTypeId);
      }
  });
    
  $scope.$on('nsat-radial-metric-type-selection-changed', function(event, benchmarkMetricTypeService) {
    if (benchmarkMetricTypeService.widgetTypeId == 11) {
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric = benchmarkMetricTypeService.metricSelected;
        enableDisableConfirmButton(benchmarkMetricTypeService.widgetTypeId);
      }
  });  

  function enableDisableConfirmButton(npsWidgetTypeId) {
    if (npsWidgetTypeId == 11) {
      if (benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkSelected) {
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

  vm.benchmarkMetricTypeService = benchmarkMetricTypeService;  
  var unregisterMetricWatcher = $scope.$watch('vm.benchmarkMetricTypeService.metricSelected', function(newValue){
    if (vm.npsWidgetTypeId == 11)
      showHideMagnetFooter();
  }, true);

  vm.benchmarkPeergroupService = benchmarkPeergroupService;
  var unregisterBenchmarkWatcher = $scope.$watch('vm.benchmarkPeergroupService.benchmarkList', function(newValue){
    if (vm.npsWidgetTypeId == 11)
      showHideMagnetFooter();
  }, true);

  // Logic to show or hide magnet footer
  function showHideMagnetFooter(){    
    if ( benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkList ) {
      vm.showNsatRadialMagnetFooter = true;
      unregisterMetricWatcher();
      unregisterBenchmarkWatcher();
    }
  }
}]);