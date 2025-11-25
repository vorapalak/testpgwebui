'use strict'

angular.module('chartUnitPerformancePxModule.configuration', [
  'chartUnitPerformancePxModule.service',
  'utilityModule.highcharts',
  'utilityModule.jquery',
  'utilityModule'
])
.factory('unitPerformancePxConfiguration', [
  'unitPerformancePxService',
  'pxUnitPerfScentService',
  '$interval',
  'highcharts',
  'jQuery',
  function (unitPerformancePxService, pxUnitPerfScentService, $interval, Highcharts, $) {
    return function (unitPerformanceResult, unitPerformancePxConfig, vm) {
      var chart = $('#chart' + vm.widgetId).highcharts()
      var options = chart.options
      options.series = []

      var isSites = unitPerformanceResult.isSites

      var unitsSeriesData = unitPerformancePxService.getUnitSeriesData(unitPerformanceResult.unitSet, isSites)
      var peerGroupSeriesData = unitPerformancePxService.getPeerGroupSeriesData(unitPerformanceResult.peerGroupSet)
      var scoreType = unitPerformanceResult.peerGroupSet[0].peerGroupScore.type

      var quarterLabels = []

      unitPerformanceResult.peerGroupSet.forEach(function (peerGroupSet) {
        quarterLabels[quarterLabels.length] = peerGroupSet.quarter.label
      }, this)

      var benchmarkPeerGroupName = ''
      if (typeof unitPerformancePxConfig.benchmark !== 'undefined' && unitPerformancePxConfig.benchmark !== null) {
        benchmarkPeerGroupName = unitPerformancePxConfig.benchmark.name
      }
      var selectedDateType = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel
      var colors = ['#9987b9', '#3F3F3F', '#9A8B7D', '#2E7D32'];
      var i = 0
      // dynamically add more colors based on the length of the results
      if (unitsSeriesData.length > colors.length) {
        var originalColorArray = angular.copy(colors)
        var timesToPushNewColors = unitsSeriesData.length / colors.length
        for (i = 0; i <= timesToPushNewColors; i++) {
          originalColorArray.forEach(function (colorItem) {
            colors.push(colorItem)
          }, this)
        }
      };

      // Sending Unit Scores for all quarters to chart
      var chartSeries = []
      unitsSeriesData.forEach(function (scores, unitsSeriesDataKey) {
        chartSeries.push({
          type: 'column',
          name: unitPerformancePxService.getUnitNameById(unitPerformancePxConfig.units, unitsSeriesDataKey, isSites),
          color: colors[i++],
          data: scores,
          tooltip: {
            useHTML: true,
            headerFormat: '',
            pointFormatter: function () {
              var headerContent = '<span style="font-size:10px">' + this.category + '</span><br>'
              var seriesContent = this.series.name + ': ' + '<b>' + Highcharts.numberFormat(this.y, 2) + '</b><br>'
              var nSize = 'N=' + '<b>' + this.surveyCount + '</b>'
              return '<div>' + headerContent + seriesContent + nSize + '</div>'
            },
            shared: true
          }
        })
      })

      // Sending PeerGroup Scores for all quarters to chart
      chartSeries.push({
        type: 'spline',
        color: '#F27D58',
        name: 'PG Peer Group',
        data: peerGroupSeriesData,
        tooltip: {
          useHTML: true,
          headerFormat: '',
          pointFormatter: function () {
              var headerContent = '<span style="font-size:10px">' + this.label + '</span><br>'
              var seriesContent = benchmarkPeerGroupName + ': <b>' + Highcharts.numberFormat(this.y, 2) + '</b><br>' + this.peergroupN
              return '<div>' + headerContent + seriesContent + '</div>'
          },
          shared: true
        },
        marker: {
          lineWidth: 0.8,
          lineColor: '#F27D58',
          fillColor: 'white',
          symbol: 'circle'
        }
      })

      options.series = chartSeries

      // Configuring title, xAxis and yAxis labels
      options.title.text = 'Patient Satisfaction - ' + benchmarkPeerGroupName + ' ' + ' - ' + (scoreType == 1 ? 'Mean' : 'Top Box') + ' - ' + selectedDateType
      options.subtitle.text = unitPerformancePxService.setChartHeading(unitPerformancePxConfig)
      options.xAxis[0].categories = quarterLabels
      options.yAxis[0].title.text = scoreType === 1 ? 'Unit Mean' : 'Top Box for CAHPS'

      chart = new Highcharts.Chart(options)

      var xAxisDiv = $('.highcharts-xaxis-labels')
      xAxisDiv.addClass('px-chart-xaxis-labels')

      $interval(function () {
        var chart = $('#chart' + vm.widgetId).highcharts()
        if (chart) {
          chart.reflow()
        }
      }, 1500)
    }
  }])
