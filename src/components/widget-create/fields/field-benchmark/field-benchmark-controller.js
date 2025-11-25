'use strict'

angular.module('fieldBenchmarkModule.controller', ['fieldBenchmarkModule.service', 'benchmarkApiModule', 'fieldServiceSiteModule'])
.controller('fieldBenchmarkController', [
  'fieldBenchmarkService',
  '$scope',
  'benchmarkApi',
  'serviceSiteProperty',
  'metricProperty',
  '$sessionStorage',
  function (benchmarkService, $scope, benchmarkApi, serviceSiteProperty, metricProperty, $sessionStorage) {
    var fieldVm = this
    fieldVm.metricProperty = metricProperty
    setBenchmark()
    $scope.$watch('fieldVm.metricProperty', function (newValue) {
      getBenchmark()
    }, true)

    function setBenchmark () {
      if (benchmarkService.benchmarkList === null) {
        getBenchmark()
      } else {
        fieldVm.benchmarkList = benchmarkService.benchmarkList
        fieldVm.benchmarkSelected = benchmarkService.benchmarkSelected
      }
    }

    function getBenchmark () {
      benchmarkApi.get({
        'serviceId': serviceSiteProperty.serviceSelected.serviceId,
        'siteId': serviceSiteProperty.getSelectedSites()[0],
        'clientId': $sessionStorage.accountSelected.clientId
      }).$promise.then(function (data) {
        benchmarkService.benchmarkList = data.response
        selectDefaultBenchmark()
        saveBenchmark()
      })
    }

    function selectDefaultBenchmark () {
      const benchmark = benchmarkService.getDefaultBenchmark(fieldVm.metricProperty.metric)
      fieldVm.benchmarkList = [benchmark]
      fieldVm.benchmarkSelected = benchmark
    }

    function saveBenchmark () {
      benchmarkService.benchmarkList = fieldVm.benchmarkList
      benchmarkService.benchmarkSelected = fieldVm.benchmarkSelected
    }
    fieldVm.saveBenchmark = saveBenchmark
  }
])

