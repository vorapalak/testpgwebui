angular.module('chart.breakoutComparison.configuration', [
  'fieldPeerGroupModule.service',
  'utilityModule.arrays',
  'utilityModule.jquery',
  'utilityModule.highcharts',
  'utilityModule.metrics',
  'utilities.timeFrame'
]).factory('breakoutComparisonConfiguration', [
  'breakoutComparisonService',
  'fieldPeerGroupService',
  'metrics',
  'jQuery',
  'highcharts',
  'timeFrameUtility',
  '_',
  function (breakoutComparisonService, fieldPeerGroupService, metrics, jQuery, highcharts, timeFrameUtility, _) {
    function baseConfiguration () {
      var defaultChartConfiguration
      defaultChartConfiguration = {
        options: {
          chart: {
            type: 'column',
            animation: true,
            height: 190,
            loading: true,
            marginTop: 24,
            marginLeft: 55,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            events: {
              load: function () {
                var label = this.renderer.label('Chart loading', jQuery(this.container).width() / 2, jQuery(this.container).height() / 2)
                  .attr({
                    fill: highcharts.getOptions().colors[0],
                    padding: 10,
                    r: 5,
                    zIndex: 8
                  })
                  .css({
                    color: '#FFFFFF'
                  })
                  .add()
                setTimeout(function () {
                  label.fadeOut()
                }, 1000)
              }
            }
          },
          lang: {
            noData: ''
          },
          legend: {
            enabled: false,
            itemStyle: {
              font: '8pt Arial, Verdana, sans-serif',
              color: '#A0A0A0'
            },
            itemHoverStyle: {
              color: '#FFF'
            },
            itemHiddenStyle: {
              color: '#444'
            }
          },
          loading: true,
          credits: { enabled: false },
          exporting: { enabled: false },
          title: { text: '' },
          plotOptions: {
            column: {
              states: {
                hover: { enabled: false }
              },
              dataLabels: {
                enabled: true,
                color: 'gray',
                align: 'center',
                style: {
                  fontWeight: 'bold',
                  fontSize: 17
                },
                rotation: -90,
                y: 60,

                formatter: function () {
                  return breakoutComparisonService.getFormatter(this.point)
                }
              },
              pointPadding: 0.2,
              borderWidth: 0,
              maxPadding: 0.1,
              marker: {
                enabled: true
              },
              events: {
                click: function (e) {
                  e.preventDefault()
                  return false
                }
              }
            },
            series: {
              marker: {
                fillColor: '#FFFFFF',
                lineWidth: 2,
                lineColor: null,
                symbol: 'circle'
              },
              linewidth: 3,
              margin: 3,
              groupPadding: 0
            }
          },
          xAxis: { // Survey Item
            categories: [],
            crosshair: false,
            enabled: false,
            labels: {
              enabled: false,
              style: {
                fontSize: '9px',
                fontWeight: 'normal',
                whiteSpace: 'nowrap'
              }
            }
          },
          yAxis: [{ // Rank/Percentile/Top Box
            tickPositioner: function (min, max) {
              if (max === 0) { max = 100 };
              return [Math.round(min), Math.round((min + max) / 2), Math.round(max)]
            },
            labels: {
              format: '{value}%',
              color: 'black'
            },
            gridLineColor: 'transparent',
            lineWidth: 0,
            minorGridLineWidth: 0,
            lineColor: 'transparent',
            title: {
              text: 'Top Box Score',
              align: 'high',
              color: 'black',
              rotation: 0,
              x: 90,
              y: -12
            },
            plotLines: [{
              value: 0,
              width: 1,
              color: '#808080'
            }]
          }],
          tooltip: {
            formatter: function () {
              return breakoutComparisonService.getTooltip(this.point)
            },
            headerFormat: '',
            backgroundColor: '#FFFFFF',
            borderWidth: 3,
            style: {
              padding: 2,
              fontSize: '14px',
              color: '#000',
              fontFamily: 'Arial'
            }
          }
        },
        series: [{ dashStyle: 'dash' }]
      }
      return defaultChartConfiguration
    }

    function configureChartOptions (vm, chartDataResults, widgetDetail) {
      var metric = widgetDetail.metrics[0]
      var chart = jQuery('#chart' + vm.widgetId).highcharts()
      var options = chart.options
      vm.resultData = fieldPeerGroupService.getPeerGroupDataFromResults(chartDataResults)

      options.chart.type = 'column'

      vm.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)

      if (chartDataResults && chartDataResults.length > 0 && !vm.requestTimeout) {
        var metricDataPoint = 0
        var nullDataPointCounter = 0

        var maxScore = _.max(chartDataResults, function (resultItem) {
          return resultItem.score
        })

        chart.yAxis[0].update({
          max: maxScore.score,
          min: 0
        })

        var sortedByScore = _.sortBy(chartDataResults, function (item) {
          return -item.score
        })

        vm.serviceName = chartDataResults[0].fusionServiceName
        vm.surveyItemType = chartDataResults[0].surveyItemType
        vm.surveyItemName = chartDataResults[0].reportName

        sortedByScore.forEach(function (surveyItemElement, index) {
          var noData = false
          var columnColor = options.colors[index]
          var peerGroupN = fieldPeerGroupService.getPeerGroupNFromData(surveyItemElement)

          vm.surveyItemType = breakoutComparisonService.getSurveyItemType(surveyItemElement.surveyItemType)
          metricDataPoint = breakoutComparisonService.getMetricDataPoint(metric, surveyItemElement)

          if (metricDataPoint === null) {
            nullDataPointCounter++
          }

          highcharts.seriesTypes.bar.prototype.pointAttrToOptions.dashstyle = 'dashStyle'

          var seriesItem = {
            name: surveyItemElement.clientFacilityUnitName,
            surveyName: surveyItemElement.reportName,
            siteName: surveyItemElement.clientFacilitySiteName,
            borderColor: 'gray',
            borderWidth: 1,
            dashStyle: 'solid',
            data: []
          }

          noData = (metricDataPoint === 0)
          if (noData) {
            columnColor = 'white'
            metricDataPoint = 75
            seriesItem.dashStyle = 'dash'
          }

          var seriesItemData = {
            'y': metricDataPoint,
            'nVal': surveyItemElement.numberOfSurveys,
            'NVal': peerGroupN,
            'siteName': surveyItemElement.clientFacilitySiteName,
            'unitName': surveyItemElement.clientFacilityUnitName,
            'metric': metric,
            'color': columnColor,
            'noData': noData
          }

          seriesItem.data.push(seriesItemData)
          options.series.push(seriesItem)
        })

        if (chartDataResults.length === nullDataPointCounter) {
          vm.surveyDataAvailable = false
          if (metrics.isRank(metric)) {
            vm.noDataMessage = fieldPeerGroupService.getPeerGroupNOrEmptyMessage(chartDataResults, vm.noDataMessage)
          }
        }

        breakoutComparisonService.configureChartOptions(options, metric)

        chart = new highcharts.Chart(options)
        jQuery('#chart' + vm.widgetId).highcharts().reflow()
      } else {
        if (!vm.requestTimeout) {
          vm.surveyDataAvailable = false
        }
        vm.serviceName = widgetDetail.services[0].serviceName
        if (widgetDetail.isSurveyItemOverallSelected === true) {
          vm.surveyItemType = 'PG Survey Item'
          vm.surveyItemName = 'PG Overall'
        } else if (widgetDetail.surveyItemSections) {
          if (widgetDetail.surveyItemSections[0].surveyItemSectionTypeId === 2) {
            vm.surveyItemType = 'PG Survey Item'
          } else if (widgetDetail.surveyItemSections[0].surveyItemSectionTypeId === 1) {
            vm.surveyItemType = 'CAHPS Survey Item'
          }
          vm.surveyItemName = widgetDetail.surveyItemSections[0].itemName
        } else {
          if (widgetDetail.surveyItems[0].surveyItemTypeId === 3) {
            vm.surveyItemType = 'PG Survey Item'
          } else if (widgetDetail.surveyItems[0].surveyItemTypeId === 7) {
            vm.surveyItemType = 'CAHPS Survey Item'
          } else {
            vm.surveyItemType = breakoutComparisonService.getSurveyItemTypeName(widgetDetail.surveyItems[0].surveyItemTypeId)
          }
          vm.surveyItemName = widgetDetail.surveyItems[0].itemName
        }
      }
    }

    return {
      baseConfiguration: baseConfiguration,
      configureChartOptions: configureChartOptions
    }
  }
])
