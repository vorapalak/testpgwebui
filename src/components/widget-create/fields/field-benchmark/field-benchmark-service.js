'use strict'

angular.module('fieldBenchmarkModule.service', [
  'utilityModule.metrics'
])
  .factory('fieldBenchmarkService', [
    'metrics',
    function (metrics) {
      const benchmarks = defaultBenchmarks()
      var benchmarkService = {
        reset: reset,
        getDefaultBenchmark: getDefaultBenchmark
      }
      return benchmarkService

      function reset () {
        benchmarkService.benchmarkList = null
        benchmarkService.benchmarkSelected = null
      }

      function getDefaultBenchmark (metric) {
        if (metrics.isScore(metric)) return benchmarks.NotApplicable
        if (metrics.isRank(metric)) return benchmarks.AllRespondents
      }

      function defaultBenchmarks () {
        return {
          NotApplicable: {
            benchmarkGroupId: -999,
            benchmarkBy: 'Not Applicable'
          },
          AllRespondents: {
            benchmarkGroupId: 0,
            benchmarkBy: 'All Respondents'
          }
        }
      }
    }])
