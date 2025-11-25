'use strict';

angular.module('nsciRadialScentModule').directive('nsciRadialScent', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/nsci-radial-scent/nsci-radial-scent.html',
    scope: {
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'NsciRadialScentController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('nsciRadialScentModule').controller('NsciRadialScentController', [
  '$scope',
  '$state',
  '$sessionStorage',
  'nsciRadialScentService',
  'benchmarkMetricTypeService',
  'benchmarkPeergroupService',
  'magnetSoiFooterService',
  function (
    $scope,
    $state,
    $sessionStorage,
    nsciRadialScentService,
    benchmarkMetricTypeService,
    benchmarkPeergroupService,
    magnetSoiFooterService
  ) {

    var vm = this

    vm.nsciRadialScentService = nsciRadialScentService
    vm.nsciRadialScentService.resetSelection()
    vm.timeframeSelected = {}
    vm.showNsciRadialMagnetFooter = false
    vm.label = 'Timeframe'


    $scope.$on('magnet-benchmark-selection-changed', function (event, benchmarkPeergroupService) {
      if (benchmarkPeergroupService.widgetTypeId == 9) {
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.widgetTypeId = benchmarkPeergroupService.widgetTypeId;
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.benchmark = benchmarkPeergroupService.benchmarkSelected;
        enableDisableConfirmButton(benchmarkPeergroupService.widgetTypeId);
      }
    });

    $scope.$on('nsci-radial-metric-type-selection-changed', function (event, benchmarkMetricTypeService) {
      if (benchmarkMetricTypeService.widgetTypeId == 9) {
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.metric = benchmarkMetricTypeService.metricSelected;
        enableDisableConfirmButton(benchmarkMetricTypeService.widgetTypeId);
      }
    });

    $scope.$on('radial-timefame-select-invalid', configInvalidSelect)
    function configInvalidSelect() {
      enableDisableConfirmButton(false, false)
    }

    function enableDisableConfirmButton(npsWidgetTypeId) {
      if (npsWidgetTypeId == 9) {
        if (benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkSelected) {
          magnetSoiFooterService.submit = true;
          magnetSoiFooterService.cancel = true;
        } else {
          magnetSoiFooterService.submit = false;
          magnetSoiFooterService.cancel = true;
        }
        $scope.$broadcast('magnet-footer-service-changed', npsWidgetTypeId);
      }
    }

    vm.benchmarkMetricTypeService = benchmarkMetricTypeService;
    var unregisterMetricWatcher = $scope.$watch('vm.benchmarkMetricTypeService.metricSelected', function (newValue) {
      if (vm.npsWidgetTypeId == 9)
        showHideMagnetFooter();
    }, true);

    vm.benchmarkPeergroupService = benchmarkPeergroupService;
    var unregisterBenchmarkWatcher = $scope.$watch('vm.benchmarkPeergroupService.benchmarkList', function (newValue) {
      if (vm.npsWidgetTypeId == 9)
        showHideMagnetFooter();
    }, true);

    // Logic to show or hide magnet footer
    function showHideMagnetFooter() {
      if (benchmarkMetricTypeService.metricSelected && benchmarkPeergroupService.benchmarkList) {
        vm.showNsciRadialMagnetFooter = true;
        unregisterMetricWatcher();
        unregisterBenchmarkWatcher();
      }
    }

    vm.timeframeChange = function (selected) {
      vm.timeframeSelected = selected;

      magnetSoiFooterService.submit = true;
      magnetSoiFooterService.cancel = true;
      enableDisableConfirmButton(vm.npsWidgetTypeId);
    }
  }])