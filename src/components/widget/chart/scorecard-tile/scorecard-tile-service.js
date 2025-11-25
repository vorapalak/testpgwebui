angular.module('chart.scorecardTile.service', [
  'utilityModule.peergroup',
  'fieldPeerGroupModule.service',
  'chartsModule.common.states'
])
.factory('scorecardTileService', [
  '$filter',
  'fieldPeerGroupService',
  'peergroup',
  'widgetState',
  function ($filter, fieldPeerGroupService, peergroup, widgetState) {
    var DECIMAL_PLACES = 2

    function setScore (vm, currentData, prevData) {
      var scoreMissing = false
      vm.showScore = true

      if (typeof currentData.fusionServiceName !== 'undefined' && currentData.fusionServiceName !== null) {
        vm.currentScore = $filter('formatNumber')(currentData.score, DECIMAL_PLACES)
        vm.nValue = currentData.numberOfSurveys

        if (vm.currentScore === null) {
          vm.scoreChangeSign = ''
          scoreMissing = true
          vm.curDataMissing = true
        }
      } else {
        vm.scoreChangeSign = ''
        scoreMissing = true
        vm.curDataMissing = true
      }

      if (typeof prevData.score !== 'undefined' && prevData.score !== null) {
        vm.previousScore = $filter('formatNumber')(prevData.score, DECIMAL_PLACES)
        if (vm.previousScore === null) {
          vm.scoreChangeSign = ''
          scoreMissing = true
          vm.prevDataMissing = true
        }
      } else {
        vm.scoreChangeSign = ''
        scoreMissing = true
        vm.prevDataMissing = true
      }

      if (!scoreMissing) {
        vm.scoreDelta = $filter('formatNumber')((vm.currentScore - vm.previousScore), DECIMAL_PLACES)
        vm.scoreChangeSign = (vm.scoreDelta > 0) ? '+' : ''
      }
    }

    function setRank (vm, currentData, prevData) {
      var rankMissing = false
      vm.showRank = true

      if (typeof currentData.fusionServiceName !== 'undefined' && currentData.fusionServiceName !== null) {
        vm.currentRank = currentData.rank
        vm.nValue = currentData.numberOfSurveys

        if (vm.currentRank === null) {
          vm.rankChangeSign = ''
          rankMissing = true
          vm.curDataMissing = true
        }
      } else {
        vm.currentRank = 0
        vm.nValue = 0
        vm.rankChangeSign = ''
        rankMissing = true
        vm.curDataMissing = true
      }

      if (typeof prevData.rank !== 'undefined' && prevData.rank !== null) {
        vm.previousRank = prevData.rank
        if (vm.previousRank === null) {
          vm.rankChangeSign = ''
          rankMissing = true
          vm.prevDataMissing = true
        }
      } else {
        vm.rankChangeSign = ''
        rankMissing = true
        vm.prevDataMissing = true
      }

      if (!rankMissing) {
        vm.rankDelta = (vm.currentRank - vm.previousRank)
        vm.rankChangeSign = (vm.rankDelta > 0) ? '+' : ''
      }
    }

    function getBenchmarkPeriod (result) {
      if (typeof result !== 'undefined' && result !== null) {
        var bp = {
          benchmarkPeriod: result.benchmarkPeriod,
          benchmarkPeriodBegin: result.benchmarkPeriodBegin,
          benchmarkPeriodEnd: result.benchmarkPeriodEnd,
          showBP: false
        }

        if (
          (typeof bp.benchmarkPeriodBegin !== 'undefined' && bp.benchmarkPeriodBegin !== null && bp.benchmarkPeriodBegin.length > 0) &&
          (typeof bp.benchmarkPeriodEnd !== 'undefined' && bp.benchmarkPeriodEnd !== null && bp.benchmarkPeriodEnd.length > 0)
        ) {
          bp.showBP = true
        }

        return bp
      }

      return 'N/A'
    }

    function mapSurveyItemTypeIdToName (surveyItemTypeId) {
      var surveyItemTypeName = ''

      switch (surveyItemTypeId) {
        case 1:
          surveyItemTypeName = 'Press Ganey Overall'
          break
        case 2:
          surveyItemTypeName = 'Press Ganey Section'
          break
        case 3:
          surveyItemTypeName = 'Press Ganey Standard Question'
          break
        case 4:
          surveyItemTypeName = 'Press Ganey Custom Question'
          break
        case 5:
          surveyItemTypeName = 'CAHPS Domain'
          break
        case 6:
          surveyItemTypeName = 'CAHPS Global Question'
          break
        case 7:
          surveyItemTypeName = 'CAHPS Question'
          break // or CAHPS Analytical QUESTIOn
        case 8:
          surveyItemTypeName = 'CAHPS About You Question'
          break
        case 9:
          surveyItemTypeName = 'CAHPS Screener Question'
          break
        case 'PG Overall':
        case 'PG Standard Overall':
        case 'PG Question':
        case 'PG Section':
          surveyItemTypeName = 'PG Survey Item'
          break
        case 'CAHPS Question':
        case 'CAHPS Domain':
        case 'Global':
          surveyItemTypeName = 'CAHPS Survey Item'
          break
        default:
          // above values should be correct in long run but we are using the below values until then
          surveyItemTypeName = 'Survey Item'
          break
      }
      return surveyItemTypeName
    }

    function calculateEndState (vm) {
      if (vm.requestTimeout) return { state: widgetState.REQUEST_TIMEOUT }
      if (!vm.hasSitesOnPermissions) return { state: widgetState.NO_SITE_PERMISSIONS }

      if (!vm.surveyDataAvailable) {
        if (vm.resultData && peergroup.hasNLessThanMinimumN(vm.resultData)) {
          return {
            state: widgetState.PEERGROUP_N_LESS_THAN_MINIMUM,
            data: vm.resultData.peerGroupMinimumN
          }
        }

        return { state: widgetState.NO_DATA_AVAILABLE }
      }

      return { state: widgetState.LOADED }
    }

    return {
      setScore: setScore,
      setRank: setRank,
      getBenchmarkPeriod: getBenchmarkPeriod,
      mapSurveyItemTypeIdToName: mapSurveyItemTypeIdToName,
      calculateEndState: calculateEndState
    }
  }
])
