angular.module('summaryDataTableModule.service', [
  'utilityModule.metrics',
  'utilityModule.arrays',
  'utilityModule.moment',
  'fieldPeerGroupModule.service',
  'utilityModule.peergroup',
  'chartsModule.common.states'
]).factory('summaryDataTableService', [
  '$filter',
  'metrics',
  'moment',
  '_',
  'fieldPeerGroupService',
  'peergroup',
  'widgetState',
  function ($filter, metrics, moment, _, fieldPeerGroupService, peergroup, widgetState) {
    var DECIMAL_POINTS = 2
    const METRIC_TYPE_RANK = 'rank'
    const METRIC_TYPE_SCORE = 'score'

    function isCahpsGlobal (surveyItemType) {
      return surveyItemType === 'Global'
    }

    function isPgOverall (surveyItemType) {
      return surveyItemType === 'PG Overall'
    }

    function isSectionOrDomain (surveyItemType) {
      return surveyItemType === 'PG Section' || surveyItemType === 'CAHPS Domain'
    }

    function isGlobalSurveyItems (surveyItemType) {
      return surveyItemType === 'Global Survey Items'
    }

    function isCahpsOrPgQuestion (surveyItemType) {
      return surveyItemType === 'CAHPS Question' || surveyItemType === 'PG Question'
    }

    function getTreeLevel (surveyItemType) {
      if (isPgOverall(surveyItemType)) {
        return null
      } else if (isCahpsOrPgQuestion(surveyItemType)) {
        return 1
      } else {
        return 0
      }
    }

    function getReportName (dataItem) {
      var reportName = dataItem.reportName
      return isGlobalSurveyItems(dataItem.surveyItemType) ? 'Global - ' + reportName : reportName
    }

    function getDataRange (dataItem, isCustomDate, timeFrameLabel) {
      return {
        current: getCurrentData(dataItem.resultData, isCustomDate, timeFrameLabel) || {},
        previous: getPreviousData(dataItem.resultData, isCustomDate, timeFrameLabel) || {}
      }
    }

    function getCurrentData (resultData, isCustomDate, timeFrameLabel) {
      if (!resultData.length) return {}
      if (isCustomDate) return resultData[0]

      return resultData.filter(function (data) {
        return data.period === timeFrameLabel
      })[0]
    }

    function getPreviousData (resultData, isCustomDate, timeFrameLabel) {
      if (!resultData.length) return {}
      if (isCustomDate) return {}

      return resultData.filter(function (data) {
        return data.period !== timeFrameLabel
      })[0]
    }

    function calculateDataValues (dataRange, metric, isCustomDate) {
      var dataValues

      if (metrics.isScore(metric)) {
        dataValues = calculateMetricDataValues(METRIC_TYPE_SCORE, dataRange, isCustomDate)
        dataValues.current = isNumeric(dataValues.current) ? $filter('formatNumber')(dataValues.current, DECIMAL_POINTS) : 'N/A'
        dataValues.previous = isNumeric(dataValues.previous) ? $filter('formatNumber')(dataValues.previous, DECIMAL_POINTS) : 'N/A'
        return dataValues
      }
      dataValues = calculateMetricDataValues(METRIC_TYPE_RANK, dataRange, isCustomDate)
      dataValues.current = getRankText(dataValues.current)
      dataValues.previous = getRankText(dataValues.previous)

      return dataValues
    }

    function calculateMetricDataValues (metricType, dataRange, isCustomDate) {
      var previousValue = dataRange.previous[metricType]
      var currentValue = dataRange.current[metricType]
      var hasPrevious = !isCustomDate && isNumeric(previousValue)
      var hasDelta = hasPrevious && isNumeric(currentValue)
      var currentPeergroupData = getPeergroupData(dataRange.current, metricType)
      var previousPeergroupData = getPeergroupData(dataRange.previous, metricType)

      return {
        current: currentPeergroupData.isLessThanMinimumN
          ? currentPeergroupData.peerGroupN
          : isNumeric(currentValue) ? currentValue : null,
        previous: previousPeergroupData.isLessThanMinimumN
          ? previousPeergroupData.peerGroupN
          : hasPrevious && isNumeric(previousValue) ? previousValue : null,
        delta: hasDelta && (currentValue - previousValue) || 0,
        nValue: dataRange.current.numberOfSurveys
      }
    }

    function isNumeric (value) {
      if (angular.isUndefined(value)) return false
      if (value === null) return false
      return !isNaN(value)
    }

    function getRankText (value) {
      if (isNumeric(value)) return value.toString()
      if ((typeof value) === 'string' && value.indexOf('N<') >= 0) return value
      return 'N/A'
    }

    function getPeergroupData (dataRangeValue, metricType) {
      var model = { peerGroupN: null, isLessThanMinimumN: false }
      if (metricType === METRIC_TYPE_SCORE) return model

      dataRangeValue.peerGroupN = dataRangeValue.peerGroupN || null
      model.peerGroupN = fieldPeerGroupService.getPeerGroupNFromData(dataRangeValue)
      model.isLessThanMinimumN = fieldPeerGroupService.peerGroupNlessThanValueCompared(dataRangeValue)

      return model
    }

    function getBenchmarkPeriod (response, metric) {
      if (response && response.benchmarkPeriodBegin && response.benchmarkPeriodEnd && metrics.isRank(metric)) {
        return response.benchmarkPeriodBegin + ' - ' + response.benchmarkPeriodEnd
      }
      return 'N/A'
    }

    function setDefaultPeergroupNvalue (peergroup) {
      peergroup.peerGroupN = peergroup.peerGroupN === null ? 0 : peergroup.peerGroupN
      return peergroup
    }

    function calculateEndState (vm) {
      if (vm.requestTimeout) return { state: widgetState.REQUEST_TIMEOUT }
      if (!vm.hasSitesOnPermissions) return { state: widgetState.NO_SITE_PERMISSIONS }
      return { state: widgetState.LOADED }
    }

    return {
      isCahpsGlobal: isCahpsGlobal,
      isPgOverall: isPgOverall,
      isSectionOrDomain: isSectionOrDomain,
      isGlobalSurveyItems: isGlobalSurveyItems,
      isCahpsOrPgQuestion: isCahpsOrPgQuestion,
      getTreeLevel: getTreeLevel,
      getReportName: getReportName,
      getDataRange: getDataRange,
      calculateDataValues: calculateDataValues,
      getBenchmarkPeriod: getBenchmarkPeriod,
      calculateEndState: calculateEndState
    }
  }
])
