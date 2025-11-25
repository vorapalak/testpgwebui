'use strict';

angular.module('fieldBenchmarkMetricTypeModule').directive('fieldBenchmarkMetricType', [function (){
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-benchmark-metric-type/field-benchmark-metric-type.html',
    scope: {
          'npsWidgetTypeId': '@',      
          'widgetDetail': '=',
        },
    controller: 'magnetSoiMetricTypeController',
    controllerAs: 'fieldVm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('fieldBenchmarkMetricTypeModule').controller('magnetSoiMetricTypeController', [
 '$scope', 
 '$rootScope',
 '$state', 
 '$sessionStorage',
 'benchmarkMetricTypeService',
 'magnetSoiFooterService',                                 
  function(
    $scope, 
    $rootScope,
    $state, 
    $sessionStorage,
    benchmarkMetricTypeService,
    magnetSoiFooterService 
  ) {
    var fieldVm = this;
    fieldVm.benchmarkMetricTypeService = benchmarkMetricTypeService;
    fieldVm.benchmarkMetricTypeService.resetSelection();
    
    //On Initial page load, sets the default metric selection as 'Mean'
    initMetricType();

    function initMetricType() {
      setDefaultMetricType();
    }

    function setDefaultMetricType() {
        if (typeof fieldVm.widgetDetail.metrics !== 'undefined' && fieldVm.widgetDetail.metrics !== null) {
          fieldVm.metrics = fieldVm.widgetDetail.metrics;
          fieldVm.mean = fieldVm.metrics[0].name;
          fieldVm.median = fieldVm.metrics[1].name;
          fieldVm.metricSelected = fieldVm.widgetDetail.metrics[0];          
          saveMetricType(fieldVm.npsWidgetTypeId);
        }
    }

    function saveMetricType(widgetTypeId) {
      benchmarkMetricTypeService.widgetTypeId = widgetTypeId;
      benchmarkMetricTypeService.metricSelected = fieldVm.metricSelected;
      if (widgetTypeId == 10) 
          $rootScope.$broadcast('nsat-unit-perf-metric-type-selection-changed', benchmarkMetricTypeService);        
      else if (widgetTypeId == 11)       
          $rootScope.$broadcast('nsat-radial-metric-type-selection-changed', benchmarkMetricTypeService);
      else if (widgetTypeId == 8)       
          $rootScope.$broadcast('nsci-unit-perf-metric-type-selection-changed', benchmarkMetricTypeService);
      else if (widgetTypeId == 9)       
          $rootScope.$broadcast('nsci-radial-metric-type-selection-changed', benchmarkMetricTypeService);
    }

    //On user selection, triggers an event to magnet footer
    fieldVm.setMetricType = function(widgetTypeId) {      
      saveMetricType(widgetTypeId);
    };

    //Resetting metric type to previous state
    $scope.$on('nsat-radial-scent-reset', function(event, nurseSatisfactionRadialScentService) {
          var metricToFind = nurseSatisfactionRadialScentService.prevMetricSelected;
          var widgetTypeId = nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.widgetTypeId;
          resetMetricType(metricToFind, widgetTypeId);
    }, true);

    $scope.$on('nsat-unit-perf-scent-reset', function(event, nurseSatisfactionUnitPerfScentService) {
          var metricToFind = nurseSatisfactionUnitPerfScentService.prevMetricSelected;
          var widgetTypeId = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId;
          resetMetricType(metricToFind, widgetTypeId);
    }, true);

    $scope.$on('nsci-radial-scent-reset', function(event, nsciRadialScentService) {
          var metricToFind = nsciRadialScentService.prevMetricSelected;
          var widgetTypeId = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.widgetTypeId;
          resetMetricType(metricToFind, widgetTypeId);
    }, true);

    $scope.$on('nsci-unit-perf-scent-reset', function(event, nsciUnitPerfScentService) {
          var metricToFind = nsciUnitPerfScentService.prevMetricSelected;
          var widgetTypeId = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId;
          resetMetricType(metricToFind, widgetTypeId);
    }, true);

    function resetMetricType(metricToFind, widgetTypeId) {
      if (fieldVm.npsWidgetTypeId == widgetTypeId) {
          fieldVm.metricSelected = metricToFind;
          benchmarkMetricTypeService.metricSelected = fieldVm.metricSelected;
      }        
    }   
}]);