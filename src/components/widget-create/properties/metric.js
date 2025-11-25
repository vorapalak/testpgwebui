angular.module('properties.metric', ['utilityModule.arrays'])
  .factory('metricProperty', ['_', function (_) {
    var property = {}

    property.reset = function () {
      property.metrics = null
      property.metric = null
      property.surveyItemGroupId = null
      property.serviceId = null
    }

    property.getMetric = function () {
      var metric = getMetricById()

      return metric || property.getDefault()
    }

    function getMetricById () {
      return property.metrics && property.metric
        ? _.findWhere(property.metrics, { metricId: property.metric.metricId })
        : null
    }

    property.getDefault = function () {
      return property.metrics
        ? _.findWhere(property.metrics, { default: true })
        : null
    }

    return property
  }])
