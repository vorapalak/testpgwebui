'use strict'

angular.module('chart.surveyItemComparison.component', [
  'chart.surveyItemComparison.service',
  'chart.surveyItemComparison.configuration',
  'utilityModule'
])
  .component('chartSurveyItemComparison', {
    templateUrl: './components/widget/chart/survey-item-comparison/survey-item-comparison.html',
    bindings: {
      'property': '<',
      'widgetId': '@',
      'widgetDetail': '<'
    },
    controllerAs: 'vm',
    controller: [
      'surveyItemComparisonConfiguration',
      'chartDataApi',
      'siteLabel',
      'surveyItemComparisonService',
      chartSurveyItemComparisonController
    ]
  })
function chartSurveyItemComparisonController (
  surveyItemComparisonConfiguration,
  chartDataApi,
  siteLabelService,
  surveyItemComparisonService
) {
  var vm = this

  vm.serviceName = ''
  vm.siteLabel = ''

  vm.surveyDataAvailable = true
  vm.requestTimeout = false

  vm.benchmarkPeriod = ''
  vm.timeframe = ''
  vm.dateFrom = ''
  vm.dateTo = ''
  vm.isCustomDate = false
  vm.hasSitesOnPermissions = true
  vm.errorMessage

  // set chart defaults to scope
  vm.surveyItemComparisonConfig = surveyItemComparisonConfiguration.baseConfiguration()

  vm.$onInit = function () {
    setElementIds()
    callChartApi()
  }

  function setElementIds () {
    angular.element(document.getElementById('chart')).attr('id', 'chart' + vm.widgetId)
    angular.element(document.getElementById('chart-meta-wrapper')).attr('id', 'chart-meta-wrapper' + vm.widgetId)
    angular.element(document.getElementById('scent-wrapper')).attr('id', 'scent-wrapper' + vm.widgetId)
    angular.element(document.getElementById('chevron-column')).attr('id', 'chevron-column' + vm.widgetId)
    angular.element(document.getElementById('material-icons')).attr('id', 'material-icons' + vm.widgetId)
  }

  function callChartApi () {
    chartDataApi.getChartDataByWidgetId({
      'widgetId': vm.widgetId
    }).$promise
      .then(verifyWidgetSuccess, verifyWidgetError)
      .finally(verifyWidgetEndState)
  }

  function verifyWidgetSuccess (data) {
    vm.loading = false
    vm.siteLabel = siteLabelService.extractSiteLabel(data.response.widgetDetail)
    vm.hasSitesOnPermissions = data.response.widgetDetail.hasSitesOnPermissions
    surveyItemComparisonConfiguration.configureChartOptions(vm, data.response.results, data.response.widgetDetail)
    console.log(data.response.results)
    if (typeof data.response.results !== 'undefined' && data.response.results !== null) {
      vm.benchmarkPeriod = getBenchmarkPeriod(data.response.results[0])
    }
  }

  function verifyWidgetError (error) {
    if (error.status !== 408) return
    vm.requestTimeout = true
    surveyItemComparisonConfiguration.configureChartOptions(vm, error.data.response.results, error.data.response.widgetDetail)
  }

  function verifyWidgetEndState () {
    var endState = surveyItemComparisonService.calculateEndState(vm)
    if (!surveyItemComparisonService.widgetStateIsError(endState)) return
    vm.errorMessage = surveyItemComparisonService.getWidgetStateError(endState)
  }

  function getBenchmarkPeriod (result) {
    if (typeof result !== 'undefined' && result !== null) {
      var bp = { benchmarkPeriod: result.benchmarkPeriod, benchmarkPeriodBegin: result.benchmarkPeriodBegin, benchmarkPeriodEnd: result.benchmarkPeriodEnd, showBP: false }
      if ((typeof bp.benchmarkPeriodBegin !== 'undefined' && bp.benchmarkPeriodBegin !== null && bp.benchmarkPeriodBegin.length > 0) &&
        (typeof bp.benchmarkPeriodEnd !== 'undefined' && bp.benchmarkPeriodEnd !== null && bp.benchmarkPeriodEnd.length > 0)) {
        bp.showBP = true
      }
      return bp
    }
    return 'N/A'
  }
}
