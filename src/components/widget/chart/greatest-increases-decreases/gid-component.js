'use strict'

angular.module('gidModule.component', [
  'chartsModule.common.states',
  'chartsModule.common.messages'
]).component('gid', {
  templateUrl: './components/widget/chart/greatest-increases-decreases/gid.html',
  bindings: {
    'property': '<',
    'widgetId': '@',
    'widgetDetail': '<',
    'widgetLayout': '<'
  },
  controllerAs: 'vm',
  controller: [
    '$scope',
    'chartDataApi',
    'gidService',
    'gidWidgetHelper',
    'gidGridHelper',
    'uiGridTreeBaseService',
    'questions',
    'metrics',
    'fieldPeerGroupService',
    'uiGridConstants',
    'widgetState',
    'widgetMessage',
    '_',
    gidController
  ]
})

function gidController (
  $scope,
  chartDataApi,
  gidService,
  gidWidgetHelper,
  gidGridHelper,
  uiGridTreeBaseService,
  questions,
  metrics,
  fieldPeerGroupService,
  uiGridConstants,
  widgetState,
  widgetMessage,
  _
) {
  var vm = this

  vm.pgItemParentCount = 0
  vm.cahpsItemParentCount = 0
  vm.serviceName = ''
  vm.siteLabel = ''
  vm.benchmarkPeriod = ''
  vm.isCustomDate = false
  vm.metric = {}
  vm.error = false
  vm.errorMessage = ''

  $scope.getMetric = function () {
    return vm.metric
  }

  vm.$onInit = function () {
    getData()
  }

  var gridOptions = gidGridHelper.getBaseGridOptions()
  vm.incGridOptions = angular.copy(gridOptions)
  vm.decGridOptions = angular.copy(gridOptions)
  vm.decGridOptions.headerTemplate = '<div class="blank"></div>'

  function getData () {
    chartDataApi.getChartDataByWidgetId({
      'widgetId': vm.widgetId
    }).$promise.then(successCallback, errorCallback)
  }

  function successCallback (result) {
    gidWidgetHelper.configureWidgetRendering(vm, result.response)

    var metricLabel = getMetricLabel()
    console.log(metricLabel)
    setColumnDisplayName(vm.incGridOptions.columnDefs, 'startScore', metricLabel)
    setColumnDisplayName(vm.incGridOptions.columnDefs, 'endScore', metricLabel)
    vm.incGridOptions.gridApi.core.notifyDataChange(uiGridConstants.dataChange.COLUMN)

    gidGridHelper.handleGridsData(vm, result.response.results)
    gidGridHelper.triggerDynamicSizing(vm, $scope)

    if (result.response.results.length === 0) {
      vm.error = true
      vm.errorMessage = widgetMessage.get(widgetState.NO_DATA_AVAILABLE)
    }
  }

  function errorCallback (reason) {
    if (reason.status === 408) {
      vm.requestTimeout = true
      vm.error = true
      vm.errorMessage = widgetMessage.get(widgetState.REQUEST_TIMEOUT)
    }
  }

  function getMetricLabel () {
    if (metrics.isTopBoxScore(vm.metric)) {
      return 'TOP BOX SCORE'
    } else if (metrics.isMeanScore(vm.metric)) {
      return 'MEAN SCORE'
    }
  }

  function setColumnDisplayName (columns, field, displayName) {
    var column = _.findWhere(columns, { field: field })
    column.displayName = displayName
  }
}
