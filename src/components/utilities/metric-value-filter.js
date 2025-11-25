angular.module('utilityModule.metricValue', [
  'utilityModule.metrics'
])
.filter('metricValue', [
  'metrics',
  function (metrics) {
    return function (value, metric) {
      if (!metric || !metrics.isTopBoxScore(metric) || isNaN(value)) return value
      return value + '%'
    }
  }
])
