'use strict'

angular.module('chart.surveyItemTrend.configuration', [
  'chart.surveyItemTrend.service',
  'utilityModule.arrays',
  'utilityModule.metrics',
  'utilityModule.jquery',
  'utilityModule.highcharts',
  'fieldPeerGroupModule',
  'utilities.timeFrame'
])
  .factory('surveyItemTrendConfiguration', [
    '_',
    'jQuery',
    'highcharts',
    'metrics',
    'surveyItemTrendService',
    '$filter',
    'fieldPeerGroupService',
    'timeFrameUtility',
    function (_, $, highcharts, metrics, surveyItemTrendService, $filter, fieldPeerGroupService, timeFrameUtility) {
      return function (vm, chartDataResults, widgetDetail) {
        vm.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

        var metric = widgetDetail.metrics[0]
        var chart = $('#chart' + vm.widgetId).highcharts()
        var options = chart.options

        if (chartDataResults &&
          Array.isArray(chartDataResults) &&
          chartDataResults.length > 0 &&
          !vm.requestTimeout) {
          var scoresNullSurveyItems = 0
          var ranksNullSurveyItems = 0

          chart.showLoading()

          options.colors = [
            '#46AC1A', '#046EB8', '#E53017', '#F57F00', '#9F4FDD', '#274057',
            '#87C96A', '#509ACD', '#ED6F5D', '#FF9933', '#C18CE9', '#929BA3',
            '#2E7011', '#02426E', '#951F0F', '#B85F00', '#683390', '#16212A'
          ]

          var periodCount = 6
          var periods = timeFrameUtility.getPeriods(widgetDetail.widgetTypeTimeframe, periodCount)

          periods.forEach(function (period) {
            options.xAxis[0].categories.push(period)
          })

          var resultsGroupedByReportName = _.groupBy(chartDataResults, 'reportName')
          _.each(resultsGroupedByReportName, function (dataItems, index) {
            var label = index
            if (dataItems[0].reportName.search('Section') >= 0) { label = index + ' Section' }
            if (dataItems[0].reportName.search('Domain') >= 0) { label = index + ' Domain' }

            vm.serviceName = dataItems[0].fusionServiceName

            options.series.push({
              name: label,
              label: label,
              surveyItemType: dataItems[0].surveyItemType,
              data: _.map(options.xAxis[0].categories, function (category) {
                var score = null
                var rank = null
                var nVal = null
                var NVal = null
                var benchmarkPeriod = null
                var benchmarkPeriodBegin = null
                var benchmarkPeriodEnd = null
                var metricDataType = score

                _.each(dataItems, function (dataItem) {
                  if (dataItem.period === category) {
                    score = dataItem.score
                    if (score === null) {
                      scoresNullSurveyItems++
                    }
                    rank = dataItem.rank
                    if (rank === null) {
                      ranksNullSurveyItems++
                    }
                    NVal = fieldPeerGroupService.getPeerGroupNFromData(dataItem)
                    nVal = dataItem.numberOfSurveys
                    benchmarkPeriod = dataItem.benchmarkPeriod
                    benchmarkPeriodBegin = dataItem.benchmarkPeriodBegin
                    benchmarkPeriodEnd = dataItem.benchmarkPeriodEnd
                  }
                })

                if (metrics.isScore(metric)) {
                  metricDataType = score
                } else if (metrics.isRank(metric)) {
                  metricDataType = rank
                }

                return {
                  'y': metricDataType,
                  'NVal': NVal,
                  'nVal': nVal,
                  'benchmarkPeriod': benchmarkPeriod,
                  'benchmarkPeriodBegin': benchmarkPeriodBegin,
                  'benchmarkPeriodEnd': benchmarkPeriodEnd
                }
              })
            })
          })

          vm.surveyDataAvailable = surveyItemTrendService.hasSurveyDataAvailable(
            metric,
            chartDataResults.length,
            scoresNullSurveyItems,
            ranksNullSurveyItems
          )

          vm.resultData = null

          if (!vm.surveyDataAvailable && metrics.isRank(metric)) {
            vm.resultData = fieldPeerGroupService.getPeerGroupDataFromResults(chartDataResults)
          }

          var titleCasedMetric = $filter('titleCase')(metric.name)
          options.yAxis[0].labels.format = surveyItemTrendService.getMetricFormat(metric)
          options.yAxis[0].title.text = titleCasedMetric
          options.yAxis[0].title.offset = surveyItemTrendService.getAxisLabelOffset(titleCasedMetric)
          options.tooltip.valueDecimals = surveyItemTrendService.getMetricDecimalPlaces(metric)
          options.tooltip.pointFormat = surveyItemTrendService.getPointFormat(metric)

          vm.setCustomLegendItems(options.series)

          chart = new highcharts.Chart(options)
        } else {
          if (vm.requestTimeout !== true) {
            vm.surveyDataAvailable = false
          }

          vm.serviceName = widgetDetail.services[0].serviceName
          vm.setCustomLegendItemsNoChartData(widgetDetail)
        }
      }
    }
  ])
