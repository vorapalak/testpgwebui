'use strict'

angular.module('radialModule.service', [
  'utilityModule.arrays'
]).factory('radialService', ['_', function (_) {
  var radialService = {}

  radialService.getNsatPeerGroup = function (response) {
    return getNsatPeerGroup(response)
  }

  radialService.getNsciPeerGroup = function (response) {
    return getNsciPeerGroup(response)
  }

  function getNsatPeerGroup (response) {
    var peerGroup = null
    if (typeof response.subscaleMeasureResponses !== 'undefined' && response.subscaleMeasureResponses !== null) {
      _.some(response.subscaleMeasureResponses, function (subscaleMeasureResponse) {
        if (typeof subscaleMeasureResponse !== 'undefined' && subscaleMeasureResponse !== null) {
          if (typeof subscaleMeasureResponse.peerGroupDescription !== 'undefined' && subscaleMeasureResponse.peerGroupDescription !== null) {
            peerGroup = subscaleMeasureResponse.peerGroupDescription
          }
        }
      })
    }
    return peerGroup
  };

  function getNsciPeerGroup (response) {
    var peerGroup = null
    if (typeof response.peerGroupDescription !== 'undefined' && response.peerGroupDescription !== null) {
      peerGroup = response.peerGroupDescription
    }
    return peerGroup
  };

  return radialService
}])
