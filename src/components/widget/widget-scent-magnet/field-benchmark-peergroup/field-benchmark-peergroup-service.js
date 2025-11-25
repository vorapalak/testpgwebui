'use strict'

angular.module('fieldBenchmarkPeergroupModule.service', []).factory('benchmarkPeergroupService', [function () {
  var benchmarkPeergroupService = {}

  benchmarkPeergroupService.resetSelection = function () {
    benchmarkPeergroupService.benchmarkList = null
    benchmarkPeergroupService.benchmarkSelected = null
    benchmarkPeergroupService.widgetTypeId = null
  }

  return benchmarkPeergroupService
}
])
