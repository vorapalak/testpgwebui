angular.module('chart.breakoutComparison.component', [])
.component('chartBreakoutComparison', {
  templateUrl: './components/widget/chart/breakout-comparison/breakout-comparison.html',
  bindings: {
    'property': '<',
    'widgetId': '@',
    'widgetDetail': '<'
  },
  controllerAs: 'vm',
  controller: [
    '$scope',
    'breakoutComparisonService',
    'breakoutComparisonConfiguration',
    'chartDataApi',
    'siteLabel',
    'widgetState',
    'widgetMessage',
    breakoutComparisonController
  ]
})

function breakoutComparisonController (
    $scope,
    breakoutComparisonService,
    breakoutComparisonConfiguration,
    chartDataApi,
    siteLabelService,
    widgetState,
    widgetMessage
) {
  var vm = this

  $scope.chartDataHasCahps = false
  $scope.expandedBar = false
  vm.errorMessage = null
  vm.serviceName = ''
  vm.siteLabel = ''
  vm.benchmarkPeriod = ''
  vm.surveyDataAvailable = true
  vm.requestTimeout = false
  vm.timeframe = ''
  vm.dateFrom = ''
  vm.dateTo = ''
  vm.isCustomDate = false
  vm.resultData = {}

  vm.$onInit = function () {
    $scope.breakoutComparisonConfig = breakoutComparisonConfiguration.baseConfiguration()

    setElementIds()
    getChartData()

    console.log('vm:' + JSON.stringify(vm))
  }

  function setElementIds () {
    angular.element(document.getElementById('chart')).attr('id', 'chart' + vm.widgetId)
    angular.element(document.getElementById('chart-meta-wrapper')).attr('id', 'chart-meta-wrapper' + vm.widgetId)
    angular.element(document.getElementById('scent-wrapper')).attr('id', 'scent-wrapper' + vm.widgetId)
    angular.element(document.getElementById('chevron-column')).attr('id', 'chevron-column' + vm.widgetId)
    angular.element(document.getElementById('material-icons')).attr('id', 'material-icons' + vm.widgetId)
  }

  function getChartData () {
    chartDataApi
            .getChartDataByWidgetId({ widgetId: vm.widgetId })
            .$promise
            .then(successCallback, errorCallback)
            .finally(finallyCallback)
  }

  function successCallback (result) {
    vm.siteLabel = siteLabelService.extractSiteLabel(result.response.widgetDetail)
    vm.hasSitesOnPermissions = result.response.widgetDetail.hasSitesOnPermissions

    breakoutComparisonConfiguration.configureChartOptions(vm, result.response.results, result.response.widgetDetail)

    if (result.response.results) {
      vm.benchmarkPeriod = breakoutComparisonService.getBenchmarkPeriod(result.response.results[0])
    }
  }

  function errorCallback (reason) {
    console.log(JSON.stringify(reason))

    if (reason.status === 408) {
      vm.requestTimeout = true
      breakoutComparisonConfiguration.configureChartOptions(vm, reason.data.response.results, reason.data.response.widgetDetail)
    }
  }

  function finallyCallback () {
    var endState = breakoutComparisonService.calculateEndState(vm)

    if (!widgetState.isError(endState.state)) return

    vm.errorMessage = widgetMessage.get(endState.state, endState.data)
  }
}
