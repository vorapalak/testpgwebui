'use strict'

angular.module('chart.surveyItemComparison.service', [
  'utilityModule',
  'chartsModule.common.states',
  'chartsModule.common.messages'
])
.factory('surveyItemComparisonService', [
  '$filter',
  'jQuery',
  'highcharts',
  'metrics',
  'widgetState',
  'peergroup',
  'widgetMessage',
  function ($filter, $, Highcharts, metrics, widgetState, peergroup, widgetMessage) {
    var titleCase = $filter('titleCase')
    var twoDecimalPointNumber = $filter('twoDecimalPointNumber')
    var metricValue = $filter('metricValue')

    function getLabelFormat (metric) {
      return metrics.isTopBoxScore(metric) ? '{value}%' : '{value}'
    }

    function getDecimalPlaces (metric) {
      return metrics.isRank(metric) ? 0 : 2
    }

    function getTitleOffset (title) {
      return title.length * -3
    }

    function getTooltip (metric, name, value, count, peerGroupN, hideMetric) {
      if (metrics.isScore(metric)) value = twoDecimalPointNumber(value, 2)
      var metricFormat = '</strong><br/>' + titleCase(metric.name) + ': <strong>' + metricValue(value, metric)
      var metricName = hideMetric ? '' : metricFormat
      var tooltip = 'Name: <strong> ' + name + metricName +
        '</strong><br/>n = <strong>' + count + '</strong>'

      if (metrics.isRank(metric)) tooltip += '<br>' + peerGroupN

      return tooltip
    }

    function calculateEndState (vm) {
      if (vm.requestTimeout) return {state: widgetState.REQUEST_TIMEOUT}
      if (!vm.hasSitesOnPermissions) return {state: widgetState.NO_SITE_PERMISSIONS}

      if (!vm.surveyDataAvailable) {
        if (vm.resultData && peergroup.hasNLessThanMinimumN(vm.resultData)) {
          return {
            state: widgetState.PEERGROUP_N_LESS_THAN_MINIMUM,
            data: vm.resultData.peerGroupMinimumN
          }
        }

        return {state: widgetState.NO_DATA_AVAILABLE}
      }

      return {state: widgetState.LOADED}
    }

    function widgetStateIsError (endState) {
      return widgetState.isError(endState.state)
    }

    function getWidgetStateError (endState) {
      return widgetMessage.get(endState.state, endState.data)
    }

    return {
      getLabelFormat: getLabelFormat,
      getDecimalPlaces: getDecimalPlaces,
      getTitleOffset: getTitleOffset,
      getTooltip: getTooltip,
      calculateEndState: calculateEndState,
      widgetStateIsError: widgetStateIsError,
      getWidgetStateError: getWidgetStateError
    }
  }])
