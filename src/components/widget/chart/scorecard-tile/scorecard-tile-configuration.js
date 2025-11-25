angular.module('chart.scorecardTile.configuration', [
  'chart.scorecardTile.service',
  'utilities.timeFrame'
])
  .factory('scorecardTileConfiguration', [
    'metrics',
    'scorecardTileService',
    'highcharts',
    'jQuery',
    'moment',
    'timeFrameUtility',
    '_',
    function (metrics, scorecardTileService, highcharts, $, moment, timeFrameUtility, _) {
      function configureChart (vm, data, widgetDetail) {
        var chart = $('#chart' + vm.widgetId).highcharts()
        var options = chart.options
        var metric = vm.metric = widgetDetail.metrics[0]

        vm.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)
        vm.isCustomDate = !!widgetDetail.dateFrom

        var currentData = []
        var previousData = []

        if (typeof data !== 'undefined' && data !== null && Array.isArray(data) ? data.length > 0 : false && vm.requestTimeout !== true) {
          if (vm.isCustomDate) {
            currentData = data[0] // custom data range and to date options only return a single data point
          } else {
            _.each(data, function (dataPoint) {
              if (dataPoint.period === vm.timeFrameLabel) {
                currentData = dataPoint
              } else {
                previousData = dataPoint
              }
            })
          }

          if (typeof currentData.fusionServiceName !== 'undefined' && currentData.fusionServiceName !== null) {
            vm.serviceName = currentData.fusionServiceName

            if (currentData.surveyItemType === 3) vm.surveyItemType = 'PG Survey Item'
            else if (currentData.surveyItemType === 7) vm.surveyItemType = 'CAHPS Survey Item'
            else vm.surveyItemType = scorecardTileService.mapSurveyItemTypeIdToName(currentData.surveyItemType)

            vm.surveyItemName = currentData.reportName

            if (metrics.isRank(metric)) {
              scorecardTileService.setRank(vm, currentData, previousData)
              options.series.push({
                name: 'rank',
                data: [{
                  'y': vm.currentRank,
                  'nVal': currentData.nVal
                }],
                dataLabels: {
                  formatter: function () {
                    if (vm.currentRank <= 50) {
                      return "<span style='font-size:28px;text-align:center;color:#FF0000; margin-top:15px;'>" + vm.currentRank + '</span>'
                    } else if (vm.currentRank > 50 && vm.currentRank <= 75) {
                      return "<span style='font-size:28px;text-align:center;color:#F57F00; margin-top:15px;'>" + vm.currentRank + '</span>'
                    } else {
                      return "<span style='font-size:28px;text-align:center;color:#008000; margin-top:15px;'>" + vm.currentRank + '</span>'
                    }
                  }
                }
              }) // options series push
            }

            if (metrics.isScore(metric)) {
              scorecardTileService.setScore(vm, currentData, previousData)
            }
          } else {
            if (typeof previousData.fusionServiceName !== 'undefined' && previousData.fusionServiceName !== null) {
              // only have prev data
              vm.serviceName = previousData.fusionServiceName

              if (previousData.surveyItemType === 3) vm.surveyItemType = 'PG Survey Item'
              else if (previousData.surveyItemType === 7) vm.surveyItemType = 'CAHPS Survey Item'
              else vm.surveyItemType = scorecardTileService.mapSurveyItemTypeIdToName(previousData.surveyItemType)

              vm.surveyItemName = previousData.reportName

              if (metrics.isRank(metric)) {
                scorecardTileService.setRank(vm, currentData, previousData)
                options.series.push({
                  name: 'rank'
                }) // options series push
              }

              if (metrics.isScore(metric)) {
                scorecardTileService.setScore(vm, currentData, previousData)
              }
            } else {
              vm.prevDataMissing = true
            }
          }
        } else {
          vm.curDataMissing = true
          vm.prevDataMissing = true
        }

        if (vm.curDataMissing === true && vm.prevDataMissing === true) {
          if (vm.requestTimeout !== true) {
            vm.surveyDataAvailable = false
          }
          vm.serviceName = widgetDetail.services[0].serviceName
          if (widgetDetail.isSurveyItemOverallSelected === true) {
            vm.surveyItemType = 'PG Survey Item'
            vm.surveyItemName = 'PG Overall'
          } else if (widgetDetail.surveyItemSections) {
            if (widgetDetail.surveyItemSections[0].surveyItemSectionTypeId === 2) vm.surveyItemType = 'PG Survey Item'
            else if (widgetDetail.surveyItemSections[0].surveyItemSectionTypeId === 1) vm.surveyItemType = 'CAHPS Survey Item'
            vm.surveyItemName = widgetDetail.surveyItemSections[0].itemName
          } else {
            if (widgetDetail.surveyItems[0].surveyItemTypeId === 3) vm.surveyItemType = 'PG Survey Item'
            else if (widgetDetail.surveyItems[0].surveyItemTypeId === 7) vm.surveyItemType = 'CAHPS Survey Item'
            else vm.surveyItemType = scorecardTileService.mapSurveyItemTypeIdToName(widgetDetail.surveyItems[0].surveyItemTypeId)
            vm.surveyItemName = widgetDetail.surveyItems[0].itemName
          }
        }

        chart = new highcharts.Chart(options)
      }

      function baseConfiguration () {
        var defaultChartConfiguration

        defaultChartConfiguration = {
          options: {
            chart: {
              type: 'solidgauge',
              height: 75,
              spacingTop: 0,
              spacingLeft: 0,
              spacingRight: 0,
              spacingBottom: 0,
              events: {
                load: function (event) { }
              },
              backgroundColor: 'rgba(255, 255, 255, 0.1)'

            },
            lang: {
              noData: 'N/A'
            },
            legend: {
              enabled: false
            },
            pane: {
              center: ['50%', '50%'],
              background: {
                backgroundColor: '#fff',
                borderWidth: 1,
                shape: 'arc',
                innerRadius: '75%',
                outerRadius: '100%'
              }
            },
            tooltip: {
              enabled: false
            },
            credits: {
              enabled: false
            },
            exporting: {
              enabled: false
            },
            title: {
              text: ''
            },
            plotOptions: {
              solidgauge: {
                innerRadius: '75%',
                dataLabels: {
                  enabled: true,
                  y: 20,
                  x: 0,
                  reservedSpace: false,
                  overflow: 'justify',
                  align: 'center',
                  borderWidth: 0,
                  color: 'gray',
                  useHTML: true,
                  style: {

                    fontFamily: 'Roboto',
                    fontWeight: 'bold',
                    textAlign: 'center'
                  }
                }
              }
            },
            xAxis: {
              crosshair: false,
              labels: {
                style: {
                  fontSize: '9px',
                  fontWeight: 'normal',
                  whiteSpace: 'nowrap'
                }
              }
            },
            yAxis: {
              min: 0,
              max: 100,
              showFirstLabel: false,
              showLastLabel: false,
              // The stops is an array of tuples, where the first item is a float between 0 and 1
              // assigning the relative position in the gradient, and the second item is the color.
              stops: [
                [0, '#FF0000'], // red '#FF0000'
                [0.50, '#FF0000'], // red '#FF0000'

                [0.51, '#F57F00'], // yellow
                [0.75, '#F57F00'], // yellow

                [0.751, '#008000'], // red'#008000'
                [1.00, '#008000'] // red'#008000'
              ],
              lineWidth: 0,
              minorTickInterval: null,
              tickPixelInterval: 40,
              tickWidth: 0,
              title: {
                enabled: false,
                y: 65,
                x: 55,

                format: ''
              },

              tooltip: {
                enabled: false
              },
              credits: {
                enabled: false
              },
              labels: {
                enabled: false
              }
            }
          },
          series: []
        }

        return defaultChartConfiguration
      }

      return {
        configureChart: configureChart,
        baseConfiguration: baseConfiguration
      }
    }
  ])
