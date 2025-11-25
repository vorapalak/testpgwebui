'use strict'

angular.module('fieldPeerGroupModule.service', [])
.factory('fieldPeerGroupService', [
  '_',
  function (_) {
    const DEFAULT_VALUE_COMPARE = 7
    return {
      reset: reset,
      getPeerGroupDataFromResults: getPeerGroupDataFromResults,
      getPeerGroupDataFromResult: getPeerGroupDataFromResult,
      getPeerGroupName: getPeerGroupName,
      peerGroupNHasData: peerGroupNHasData,
      getPeerGroupNOrEmptyMessage: getPeerGroupNOrEmptyMessage,
      getPeerGroupN: getPeerGroupN,
      getPeerGroupNFromData: getPeerGroupNFromData,
      peerGroupNlessThanValueCompared: peerGroupNlessThanValueCompared
    }

    function reset () {
      this.peerGroupList = null
      this.peerGroupSelected = null
    }

    function getPeerGroupDataFromResults (results) {
      if (!results) {
        return null
      }
      if (allPeergroupsHasSameValue(results)) {
        return getCommonPeergroupFromResults(results)
      }
      var query = results.filter(function (item) {
        var valueCompare = getValueToCompare(item)
        return item.peerGroupN != null && item.peerGroupN < valueCompare
      })
      if (!query.length) {
        return null
      }
      return query.reduce(function (prev, curr) {
        return prev.peerGroupN < curr.peerGroupN ? prev : curr
      })
    }

    function getPeerGroupDataFromResult (peergroup) {
      var valueCompare = getValueToCompare(peergroup)
      return peergroup.peerGroupN != null && peergroup.peerGroupN < valueCompare
        ? peergroup : null
    }

    function getPeerGroupName (peerGroupInfo, removeLabel) {
      var defaultText = removeLabel
        ? '' : 'Peer Group '
      return peerGroupInfo !== null && peerGroupInfo.name && peerGroupInfo.name !== ''
        ? (defaultText + peerGroupInfo.name).trim() : defaultText
    }

    function peerGroupNHasData (peerGroupNdata) {
      return Boolean(peerGroupNdata && peerGroupNdata.length)
    }

    function getPeerGroupNOrEmptyMessage (peerGroupNdata, emptyMessage) {
      var peergroup = getPeerGroupDataFromResults(peerGroupNdata)
      return peerGroupNlessThanValueCompared(peergroup)
        ? getPeerGroupNFromData(peergroup) : emptyMessage
    }

    function getPeerGroupN (field, peerGroupNdata, currentValueIsFirst) {
      if (!peerGroupNHasData(peerGroupNdata) || field === '') {
        return null
      }
      var currentIndex = currentValueIsFirst === true ? 0 : 1
      var peergroupsN = {
        'previousValue': peerGroupNdata[0],
        'currentValue': peerGroupNdata[currentIndex]
      }
      return getPeerGroupNFromData(peergroupsN[field])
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

    function peerGroupNlessThanValueCompared (peerGroupNdata) {
      if (!peerGroupNdata || !validatePeergroupNvalue(peerGroupNdata.peerGroupN)) {
        return false
      }
      var valueCompare = getValueToCompare(peerGroupNdata)
      return peerGroupNdata.peerGroupN < valueCompare
    }

    function validatePeergroupNvalue (pValue) {
      return pValue !== null && !isNaN(pValue)
    }

    function getValueToCompare (peergroup) {
      if (!peergroup) return DEFAULT_VALUE_COMPARE
      return peergroup.peerGroupMinimumN || DEFAULT_VALUE_COMPARE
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
  }])
