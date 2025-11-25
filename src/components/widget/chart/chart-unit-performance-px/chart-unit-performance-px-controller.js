'use strict'

angular.module('chartUnitPerformancePxModule.controller', [
  'chartNpsDataApiModule',
  'chartUnitPerformancePxModule.service',
  'chartUnitPerformancePxModule.configuration'
]).controller('UnitPerformancePxController', [
  '$scope',
  'chartNpsDataApi',
  'unitPerformancePxService',
  '$filter',
  '$sessionStorage',
  'unitPerformancePxConfiguration',
  function (
    $scope,
    chartNpsDataApi,
    unitPerformancePxService,
    $filter,
    $sessionStorage,
    unitPerformancePxConfiguration
  ) {
    var vm = this
    vm.unitPerformanceResultAvailable = false
    var clientId = $sessionStorage.userProfile.clientId
    var accountId = $sessionStorage.userProfile.accountId
    var parentClientId = $sessionStorage.userProfile.parentClientId
    vm.errorMessage

    chartLoader()

    $scope.chartConfig = unitPerformancePxService.getUnitPerformanceChartConfiguration()
    $scope.$on('px-unit-perf-scent-widget-object-changed', function (event, unitPerfScentService) {
      vm.unitPerformanceResultAvailable = false
      var unitPerformancePxConfig = unitPerfScentService.pxUnitPerfScentWidgetObjectPrepared
      if (unitPerformancePxConfig) callChartApi(unitPerformancePxConfig)
    })

    function callChartApi (unitPerformancePxConfig) {
      if (typeof unitPerformancePxConfig.benchmark !== 'undefined' && unitPerformancePxConfig.benchmark !== null && unitPerformancePxConfig.benchmark.id !== 'undefined' &&
          typeof unitPerformancePxConfig.surveyItem !== 'undefined' && unitPerformancePxConfig.surveyItem !== null && unitPerformancePxConfig.surveyItem.id !== 'undefined' &&
          typeof unitPerformancePxConfig.service !== 'undefined' && unitPerformancePxConfig.service !== null && unitPerformancePxConfig.service.id !== 'undefined' &&
          typeof unitPerformancePxConfig.units !== 'undefined' && unitPerformancePxConfig.units !== null) {
        chartLoader()
        chartNpsDataApi.getUnitPerformanceWidgetData({
          chartName: 'pxunitperformance'
        }, {
          'ClientId': clientId,
          'AccountId': accountId,
          'ParentClientId': parentClientId,
          'PeerGroupId': unitPerformancePxConfig.benchmark.id,
          'SurveyItemId': unitPerformancePxConfig.surveyItem.id,
          'ServiceId': unitPerformancePxConfig.service.id,
          'UnitCssPairs': unitPerformancePxService.getUnitCssPairs(unitPerformancePxConfig.units),
          'SurveyDateKeyType': unitPerformancePxConfig.dateType,
          'BreakdownType': unitPerformancePxConfig.breakoutType
        }).$promise.then(function (data) {
          verifyWidgetSuccess(unitPerformancePxConfig, data)
        }, verifyWidgetError).finally(verifyWidgetEndState)
      } else verifyWidgetError()
    }

    function verifyWidgetSuccess (unitPerformancePxConfig, data) {
      if (!data.response) {
        verifyWidgetError()
        return
      }
      vm.chartLoading = false
      vm.unitPerformanceResultAvailable = true
      unitPerformancePxConfiguration(data.response, unitPerformancePxConfig, vm)
    }

    function verifyWidgetError () {
      vm.chartLoading = false
    }

    function verifyWidgetEndState () {
      var endState = unitPerformancePxService.calculateEndState(vm)
      if (!unitPerformancePxService.widgetStateIsError(endState)) return
      vm.errorMessage = unitPerformancePxService.getWidgetStateError(endState)
    }

    function chartLoader () {
      vm.chartLoading = true
      vm.unitPerformanceResultAvailable = false
    }
  }
])
