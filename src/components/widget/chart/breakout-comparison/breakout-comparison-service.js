angular.module('chart.breakoutComparison.service', [
  'utilityModule',
  'chartsModule.common.states',
  'chartsModule.common.messages'
]).factory('breakoutComparisonService', [
  '$filter',
  'metrics',
  'questions',
  'widgetState',
  'peergroup',
  function ($filter, metrics, questions, widgetState, peergroup) {
    var numberOfDecimals = 2

    function formatNumber (val, decimalPoints) {
      return $filter('twoDecimalPointNumber')(val, decimalPoints)
    }

    function getSurveyItemTypeName (surveyItemTypeId) {
      switch (surveyItemTypeId) {
        case 1:
          return 'Press Ganey Overall'
        case 2:
          return 'Press Ganey Section'
        case 3:
          return 'Press Ganey Standard Question'
        case 4:
          return 'Press Ganey Custom Question'
        case 5:
          return 'CAHPS Domain'
        case 6:
          return 'CAHPS Global Question'
        case 7:
          return 'CAHPS Question'
        case 8:
          return 'CAHPS About You Question'
        case 9:
          return 'CAHPS Screener Question'
        default:
          return null
      }
    }

    function getBenchmarkPeriod (result) {
      if (result) {
        var bp = {
          benchmarkPeriod: result.benchmarkPeriod,
          benchmarkPeriodBegin: result.benchmarkPeriodBegin,
          benchmarkPeriodEnd: result.benchmarkPeriodEnd,
          showBP: false
        }
        if ((bp.benchmarkPeriodBegin && bp.benchmarkPeriodBegin.length > 0) &&
            (bp.benchmarkPeriodEnd && bp.benchmarkPeriodEnd.length > 0)) {
          bp.showBP = true
        }
        return bp
      }
      return 'N/A'
    }

    function configureChartOptions (options, metric) {
      if (metrics.isTopBoxRank(metric)) {
        options.tooltip.valueDecimals = 0
        options.yAxis[0].title.text = 'Top Box Rank'
        options.yAxis[0].title.offset = 53
        options.yAxis[0].title.margin = 1
        options.yAxis[0].labels.format = '{value}'
      } else if (metrics.isTopBoxScore(metric)) {
        options.tooltip.valueDecimals = numberOfDecimals
        options.yAxis[0].title.text = 'Top Box Score'
        options.yAxis[0].title.offset = 50
        options.yAxis[0].title.margin = 1
        options.yAxis[0].labels.format = '{value}%'
      } else if (metrics.isMeanScore(metric)) {
        options.tooltip.valueDecimals = numberOfDecimals
        options.yAxis[0].title.text = 'Mean Score'
        options.yAxis[0].title.offset = 67
        options.yAxis[0].title.margin = 1
        options.yAxis[0].labels.format = '{value}'
      } else if (metrics.isMeanRank(metric)) {
        options.tooltip.valueDecimals = 0
        options.yAxis[0].title.text = 'Mean Rank'
        options.yAxis[0].title.offset = 69
        options.yAxis[0].title.margin = 1
        options.yAxis[0].labels.format = '{value}'
      }
    }

    function getSurveyItemType (surveyItemType) {
      if (questions.isPG(surveyItemType)) {
        return 'PG Survey Item'
      } else if (questions.isCahps(surveyItemType)) {
        return 'CAHPS Survey Item'
      }
    }

    function getMetricDataPoint (metric, surveyItem) {
      if (metrics.isScore(metric)) {
        return surveyItem.score
      } else if (metrics.isRank(metric)) {
        return surveyItem.rank
      }
    }

    function getTooltip (seriesPoint) {
      var tooltipMarkup =
        ' Site: <strong>' + seriesPoint.siteName +
        '</strong> <br/>Unit: <strong>' + seriesPoint.unitName
      var yVal = seriesPoint.y
      if (seriesPoint.noData) {
        yVal = 0
      }
      if (metrics.isTopBoxScore(seriesPoint.metric)) {
        tooltipMarkup += '</strong> <br/>Top Box Score: <strong>' + formatNumber(yVal, numberOfDecimals) + '%'
      } else if (metrics.isRank(seriesPoint.metric)) {
        tooltipMarkup += '</strong> <br/>' + seriesPoint.metric.label + ': <strong>' + yVal
      } else if (metrics.isMeanScore(seriesPoint.metric)) {
        tooltipMarkup += '</strong> <br/>Mean Score: <strong>' + formatNumber(yVal, numberOfDecimals)
      }
      tooltipMarkup += '</strong> <br/>n = <strong>' + seriesPoint.nVal + '</strong>'
      if (metrics.isRank(seriesPoint.metric)) {
        tooltipMarkup += '<br/>' + seriesPoint.NVal
      }
      return tooltipMarkup
    }

    function getFormatter (seriesPoint) {
      if (seriesPoint.noData) {
        if (metrics.isScore(seriesPoint.metric)) {
          return 'Score: 0.00'
        } else if (metrics.isRank(seriesPoint.metric)) {
          return 'Rank: 0'
        }
      }
    }

    function calculateEndState (vm) {
      if (vm.requestTimeout) return {state: widgetState.REQUEST_TIMEOUT}
      if (!vm.hasSitesOnPermissions) return {state: widgetState.NO_SITE_PERMISSIONS}

      if (!vm.surveyDataAvailable) {
        if (vm.resultData && peergroup.hasNLessThanMinimumN(vm.resultData)) {
          return {
            state: widgetState.PEERGROUP_N_LESS_THAN_MINIMUM,
            data: vm.resultData.peerGroupMinimumN
          }
        }

        return {state: widgetState.NO_DATA_AVAILABLE}
      }

      return {state: widgetState.LOADED}
    }

    return {
      getSurveyItemTypeName: getSurveyItemTypeName,
      getBenchmarkPeriod: getBenchmarkPeriod,
      configureChartOptions: configureChartOptions,
      getSurveyItemType: getSurveyItemType,
      getMetricDataPoint: getMetricDataPoint,
      getTooltip: getTooltip,
      getFormatter: getFormatter,
      calculateEndState: calculateEndState
    }
  }
])
