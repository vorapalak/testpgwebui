'use strict'

angular.module('chart.scorecardTile.component', [
  'utilityModule.metricValue',
  'chart.scorecardTile.service',
  'chart.scorecardTile.configuration',
  'chartsModule.common.states',
  'chartsModule.common.messages',
  'fieldPeerGroupModule.service'
]).component('chartScorecardTile', {
  templateUrl: 'components/widget/chart/scorecard-tile/scorecard-tile.html',
  bindings: {
    'property': '<',
    'widgetId': '@',
    'widgetDetail': '<'
  },
  controllerAs: 'vm',
  controller: [
    '$interval',
    'scorecardTileService',
    'chartDataApi',
    'siteLabel',
    'jQuery',
    'moment',
    'scorecardTileConfiguration',
    'fieldPeerGroupService',
    'widgetState',
    'widgetMessage',
    scorecardTileController
  ]
}).filter('percentage', ['$filter', function ($filter) {
  return function (input, decimals) {
    return $filter('number')(input * 100, decimals)
  }
}])

function scorecardTileController(
  $interval,
  scorecardTileService,
  chartDataApi,
  siteLabelService,
  $,
  moment,
  scorecardTileConfiguration,
  fieldPeerGroupService,
  widgetState,
  widgetMessage
) {
  var vm = this

  vm.serviceName = ''
  vm.siteLabel = ''
  vm.curDataMissing = false
  vm.prevDataMissing = false
  vm.showRank = false
  vm.showScore = false
  vm.numberOfDecimals = 2
  vm.metric = null
  vm.errorMessage = null
  vm.surveyDataAvailable = true
  vm.requestTimeout = false
  vm.benchmarkPeriod = ''

  vm.$onInit = function () {
    vm.scorecardTileConfig = scorecardTileConfiguration.baseConfiguration()

    $interval(function () {
      var chart = $('#chart' + vm.widgetId).highcharts()
      if (chart) {
        chart.reflow()
      }
    }, 1000)

    setElementIds()
    getChartData()

    console.log('vm:' + JSON.stringify(vm))
  }

  function setElementIds() {
    angular.element(document.getElementById('chart')).attr('id', 'chart' + vm.widgetId)
    angular.element(document.getElementById('chart-meta-wrapper')).attr('id', 'chart-meta-wrapper' + vm.widgetId)
    angular.element(document.getElementById('scent-wrapper')).attr('id', 'scent-wrapper' + vm.widgetId)
    angular.element(document.getElementById('chevron-column')).attr('id', 'chevron-column' + vm.widgetId)
    angular.element(document.getElementById('material-icons')).attr('id', 'material-icons' + vm.widgetId)
  }

  function getChartData() {
    chartDataApi
      .getChartDataByWidgetId({ widgetId: vm.widgetId })
      .$promise
      .then(successCallback, errorCallback)
      .finally(finallyCallback)
  }

  function successCallback(result) {
    vm.siteLabel = siteLabelService.extractSiteLabel(result.response.widgetDetail)
    vm.resultData = fieldPeerGroupService.getPeerGroupDataFromResults(result.response.results)
    vm.hasSitesOnPermissions = result.response.widgetDetail.hasSitesOnPermissions
    scorecardTileConfiguration.configureChart(vm, result.response.results, result.response.widgetDetail)

    if (result.response.results && result.response.results.length > 0) {
      for (var i = 0; i < result.response.results.length; i++) {
        if (result.response.results[i].period === vm.timeFrameLabel) {
          vm.benchmarkPeriod = scorecardTileService.getBenchmarkPeriod(result.response.results[i])
        }
      }
    }
  }

  function errorCallback(reason) {
    console.log(JSON.stringify(reason))

    if (reason.status === 408) {
      vm.requestTimeout = true
      scorecardTileConfiguration.configureChart(vm, reason.data.response.results, reason.data.response.widgetDetail)
    }
  }

  function finallyCallback() {
    var endState = scorecardTileService.calculateEndState(vm)

    if (widgetState.isError(endState.state)) {
      vm.errorMessage = widgetMessage.get(endState.state, endState.data)
    }
  }
}
