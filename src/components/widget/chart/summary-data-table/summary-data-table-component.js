'use strict'

angular.module('chart.summaryDataTable.component', [
  'summaryDataTableModule.service',
  'summaryDataTableModule.widget.helper',
  'summaryDataTableModule.grid.helper'
]).component('chartSummaryDataTable', {
  templateUrl: 'components/widget/chart/summary-data-table/summary-data-table.html',
  bindings: {
    'property': '<',
    'widgetId': '@',
    'widgetDetail': '<',
    'widgetLayout': '<'
  },
  controllerAs: 'vm',
  controller: [
    '$scope',
    'chartTreeviewDataApi',
    'summaryDataTableService',
    'summaryDataTableWidgetHelper',
    'summaryDataTableGridHelper',
    'uiGridTreeBaseService',
    'questions',
    'metrics',
    'fieldPeerGroupService',
    'widgetState',
    'widgetMessage',
    summaryDataTableController
  ]
})

function summaryDataTableController (
    $scope,
    chartTreeviewDataApi,
    summaryDataTableService,
    summaryDataTableWidgetHelper,
    summaryDataTableGridHelper,
    uiGridTreeBaseService,
    questions,
    metrics,
    fieldPeerGroupService,
    widgetState,
    widgetMessage
) {
  var vm = this

  vm.pgItemParentCount = 0
  vm.cahpsItemParentCount = 0
  vm.serviceName = ''
  vm.siteLabel = ''
  vm.benchmarkPeriod = ''
  vm.isCustomDate = false
  vm.metric = {}
  vm.peerGroupInfo = null
  vm.peerGroupNdata = null
  vm.errorMessage = null
  vm.requestTimeout = false

  vm.$onInit = function () {
    setElementIds()

    $scope.getPeerGroupName = function () {
      return !metrics.isRank(vm.metric) ? '' : fieldPeerGroupService.getPeerGroupName(vm.peerGroupInfo, true)
    }

    $scope.getPeerGroupN = function (field) {
      return !metrics.isRank(vm.metric) ? '' : fieldPeerGroupService.getPeerGroupN(field, vm.peerGroupNdata, vm.isCustomDate)
    }

    $scope.getMetric = function () {
      return vm.metric
    }

    $scope.getMetricTemplate = function () {
      if (metrics.isTopBoxScore(vm.metric)) {
        return 'TOP BOX SCORE'
      } else if (metrics.isTopBoxRank(vm.metric)) {
        return 'TOP BOX RANK'
      } else if (metrics.isMeanScore(vm.metric)) {
        return 'MEAN SCORE'
      } else if (metrics.isMeanRank(vm.metric)) {
        return 'MEAN RANK'
      }
    }

    $scope.toggleRow = function (row, evt) {
      if (questions.isPG(row.entity.type)) {
        uiGridTreeBaseService.toggleRowTreeState(vm.pgGridApi.grid, row, evt)
      } else if (questions.isCahps(row.entity.type)) {
        uiGridTreeBaseService.toggleRowTreeState(vm.cahpsGridApi.grid, row, evt)
      }
    }

        // Make copies of base grid options for each type
    var baseGridOptions = summaryDataTableGridHelper.getBaseGridOptions(getBenchmarkPeriodTooltip)
    vm.cahpsGridOptions = angular.copy(baseGridOptions)
    vm.pgGridOptions = angular.copy(baseGridOptions)
    vm.pgGridOptions.columnDefs[0].displayName = 'PG SECTIONS & QUESTIONS'
    vm.cahpsGridOptions.columnDefs[0].displayName = 'CAHPS DOMAINS & QUESTIONS'

    vm.cahpsGridOptions.onRegisterApi = function (gridApi) {
      vm.cahpsGridApi = gridApi
    }

    vm.pgGridOptions.onRegisterApi = function (gridApi) {
      vm.pgGridApi = gridApi
    }

    vm.resetAllSorting = function () {
      summaryDataTableGridHelper.resetGridSorting(vm.pgGridApi, vm.pgGridOptions)
      summaryDataTableGridHelper.resetGridSorting(vm.cahpsGridApi, vm.cahpsGridOptions)
    }

    callWidgetDataApi().finally(checkForErrors)
  }

  function callWidgetDataApi () {
    return chartTreeviewDataApi.getTreeviewDataById({
      'widgetId': vm.widgetId
    }).$promise.then(function (data) {
      vm.hasSitesOnPermissions = data.response.widgetDetail.hasSitesOnPermissions
      summaryDataTableWidgetHelper.configureWidgetRendering(vm, data.response)
      summaryDataTableGridHelper.handleGridsData(vm, data.response.treeResults)
      summaryDataTableGridHelper.triggerDynamicSizing(vm, $scope)
    },
            function (error) {
              if (error.status === 408) {
                vm.requestTimeout = true
              }
            })
  }

  function getBenchmarkPeriodTooltip () {
    return 'Benchmarking Period \r\n' + vm.benchmarkPeriod
  }

  function checkForErrors () {
    var endState = summaryDataTableService.calculateEndState(vm)

    if (!widgetState.isError(endState.state)) return

    vm.errorMessage = widgetMessage.get(endState.state, endState.data)
  }

  function setElementIds () {
    angular.element(document.getElementById('material-icons')).attr('id', 'material-icons' + vm.widgetId)
    angular.element(document.getElementById('grid')).attr('id', 'grid' + vm.widgetId)
    angular.element(document).find('.ui-grid-render-container').unbind('wheel')
    angular.element(document).find('.ui-grid-render-container').unbind('mousewheel')
    angular.element(document).find('.ui-grid-render-container').unbind('DomMouseScroll')
  }
}
