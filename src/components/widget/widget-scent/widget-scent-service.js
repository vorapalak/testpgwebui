'use strict'

angular.module('widgetScentModule.service', [])
.factory('widgetScentService', [function () {
  const widgetType = {
    SurveyItemComparisonWidget: 2,
    ScorecardTileWidget: 3,
    BreakoutComparisonWidget: 4
  }

  function isPeerGroupSelected (widgetDetail) {
    return hasData(widgetDetail) && widgetDetail.peerGroups !== null
  }

  function isBenchmarkSelected (widgetDetail) {
    return hasData(widgetDetail) && widgetDetail.benchmarkGroup !== null
  }

  function getWidgetTypeDefault (widgetDetail) {
    return isMetricTypeSelected(widgetDetail) ? widgetDetail.widgetType.defaultName : ''
  }

  function isBenchmarkAvailable (widgetDetail) {
    var metricId = isMetricTypeSelected(widgetDetail) ? widgetDetail.widgetType.id : null

    switch (metricId) {
      case widgetType.ScorecardTileWidget:
      case widgetType.BreakoutComparisonWidget:
      case widgetType.SurveyItemComparisonWidget:
        return true

      default:
        return false
    }
  }

  function isMetricTypeSelected (widgetDetail) {
    return hasData(widgetDetail) &&
      typeof widgetDetail.widgetType !== 'undefined' && widgetDetail.widgetType !== null
  }

  function hasData (widgetDetail) {
    return typeof widgetDetail !== 'undefined' && widgetDetail !== null
  }

  return {
    isBenchmarkSelected: isBenchmarkSelected,
    isPeerGroupSelected: isPeerGroupSelected,
    getWidgetTypeDefault: getWidgetTypeDefault,
    isBenchmarkAvailable: isBenchmarkAvailable
  }
}])
