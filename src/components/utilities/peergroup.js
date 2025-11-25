angular.module('utilityModule.peergroup', [
  'utilityModule.arrays'
])
.factory('peergroup', [
  '_',
  function (_) {
    const DEFAULT_MINIMUM_N = 7

    return {
      hasNLessThanMinimumN: hasNLessThanMinimumN,
      getPeerGroupFromResults: getPeerGroupFromResults,
      getPeerGroupNFromData: getPeerGroupNFromData
    }

    function getPeerGroupFromResults (results) {
      if (!results) return null

      if (allPeergroupsHasSameValue(results)) {
        return getCommonPeergroupFromResults(results)
      }

      var query = results.filter(function (item) {
        return item.peerGroupN != null && hasNLessThanMinimumN(item)
      })

      if (!query.length) return null

      return query.reduce(function (prev, curr) {
        return prev.peerGroupN < curr.peerGroupN ? prev : curr
      })
    }

    function getPeerGroupNFromData (peerGroupNdata) {
      if (!peerGroupNdata || !validatePeergroupNvalue(peerGroupNdata.peerGroupN)) return ''
      var valueCompare = getValueToCompare(peerGroupNdata)
      var value = peerGroupNdata.peerGroupN
      if (value >= valueCompare) {
        return 'N=' + value
      } else {
        return 'N<' + valueCompare
      }
    }

    function validatePeergroupNvalue (pValue) {
      return pValue !== null && !isNaN(pValue)
    }

    function hasNLessThanMinimumN (result) {
      return result.peerGroupN < getValueToCompare(result)
    }

    function getValueToCompare (peergroup) {
      return peergroup.peerGroupMinimumN || DEFAULT_MINIMUM_N
    }

    function allPeergroupsHasSameValue (results) {
      var peergroups =
        _.chain(results)
          .groupBy('peerGroupN')
          .map(function (item) {
            return item[0]
          }).value()
      return Boolean(peergroups.length === 1 && peergroups[0].peerGroupN)
    }

    function getCommonPeergroupFromResults (results) {
      if (results.length && results[0].peerGroupN) {
        return results[0]
      }
      return null
    }
  }
])
