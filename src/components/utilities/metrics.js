angular.module('utilityModule.metrics', [])
  .factory('metrics', [
    function () {
      function isScore (metric) {
        return metric.name.toLowerCase().indexOf('score') >= 0
      }

      function isRank (metric) {
        return metric.name.toLowerCase().indexOf('rank') >= 0
      }

      function isMean (metric) {
        return metric.name.toLowerCase().indexOf('mean') >= 0
      }

      function isTopBox (metric) {
        return metric.name.toLowerCase().indexOf('topbox') >= 0
      }

      function isMeanScore (metric) {
        return isMean(metric) && isScore(metric)
      }

      function isMeanRank (metric) {
        return isMean(metric) && isRank(metric)
      }

      function isTopBoxScore (metric) {
        return isTopBox(metric) && isScore(metric)
      }

      function isTopBoxRank (metric) {
        return isTopBox(metric) && isRank(metric)
      }

      return {
        isScore: isScore,
        isRank: isRank,
        isMeanScore: isMeanScore,
        isMeanRank: isMeanRank,
        isTopBoxScore: isTopBoxScore,
        isTopBoxRank: isTopBoxRank
      }
    }
  ])
