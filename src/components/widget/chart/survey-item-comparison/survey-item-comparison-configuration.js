'use strict'

angular.module('chart.surveyItemComparison.configuration', [
  'utilityModule',
  'fieldPeerGroupModule.service'
])
.factory('surveyItemComparisonConfiguration', [
  '_',
  'jQuery',
  'highcharts',
  'surveyItemComparisonService',
  'metrics',
  '$filter',
  '$interval',
  'fieldPeerGroupService',
  'peergroup',
  'timeFrameUtility',
  function (_, $, Highcharts, service, metrics, $filter, $interval, fieldPeerGroupService, peergroup, timeFrameUtility) {
    const DEFAULT_METRIC_DATA_TYPE = 75.555

    function baseConfiguration () {
      return {
        options: {
          chart: {
            type: 'column',
            height: 190,
            loading: true,
            marginTop: 24,
            marginLeft: 52,
            backgroundColor: 'rgba(255, 255, 255, 0.01)',

            events: {
              load: function () {
                var label = this.renderer.label('Chart loading', $(this.container).width() / 2, $(this.container).height() / 2)
                .attr({
                  fill: Highcharts.getOptions().colors[0],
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
            column: {
              dataLabels: {
                enabled: true,
                color: 'gray',
                align: 'center',
                style: {
                  fontWeight: 'bold',
                  fontSize: 17
                },
                rotation: -90,
                y: 65,

                formatter: function () {
                  if (this.point.showPeerGroupN) {
                    return this.point.peerGroupN
                  }

                  if (this.point.y === DEFAULT_METRIC_DATA_TYPE) return 'Score: 0.00'
                }
              },
              pointPadding: 0.1,
              grouping: false,
              borderWidth: 0,
              maxPadding: 0.1,
              marker: {
                enabled: true
              },
              events: {
                click: function (e) {
                                // this.update({ color: '#27a1de' }, true, false);
                  e.preventDefault()
                  return false
                }
              }
            },
            series: {
              marker: {
                fillColor: '#FFFFFF',
                lineWidth: 2,
                lineColor: null, // inherit from series
                symbol: 'circle'
              },

              events: {
                click: function (e) {
                                // this.update({ color: '#27a1de' }, true, false);
                  e.preventDefault()
                  return false
                }
              },
              states: {
                hover: {
                  enabled: false
                }
              },
              groupPadding: 0,
              linewidth: 3

            }
          },
          xAxis: { // Survey Item
            categories: [],
            labels: {
              enabled: true,
              style: {
                color: 'gray',
                fontSize: '11px',
                fontWeight: 'normal',
                whiteSpace: 'nowrap'
              }
            },
            maxPadding: 0.1
          },
          yAxis: [{
            tickPositioner: function (min, max) {
              max = 100

              return [Math.round(min), Math.round((min + max) / 2), Math.round(max)]
            },

            labels: {
              format: '',
              style: {
                color: 'black'
              }
            },
            gridLineColor: 'transparent',
            lineWidth: 0,
            minorGridLineWidth: 0,
            lineColor: 'transparent',
            title: {
              align: 'high',
              color: 'black',
              rotation: 0,
              x: 2,
              y: -14
            },
            plotLines: [{
              value: 0,
              width: 1,
              color: '#808080'
            }]
          }],
          tooltip: {
            formatter: function () {
              var yVal = this.point.y

              if (this.point.y === DEFAULT_METRIC_DATA_TYPE) yVal = 0

              return service.getTooltip({name: this.point.metric}, this.point.name, yVal, this.point.nVal, this.point.peerGroupN, this.point.showPeerGroupN)
            },
            backgroundColor: '#FFFFFF',
            borderWidth: 3,
            headerFormat: '',
            style: {
              padding: 3,
              fontSize: '14px',
              color: '#000',
              fontFamily: 'Arial'
            }

          }
        },
        series: []
      }
    }
    function configureChartOptions (vm, chartDataResponseResults, widgetDetail) {
      var metric = widgetDetail.metrics[0]
      var chart = $('#chart' + vm.widgetId).highcharts()
      var options = chart.options

      vm.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)
      vm.isCustomDate = widgetDetail.widgetTypeTimeframe.name === 'CustomDateRange'

      if (typeof chartDataResponseResults !== 'undefined' && chartDataResponseResults !== null && Array.isArray(chartDataResponseResults) ? chartDataResponseResults.length > 0 : false && vm.requestTimeout !== true) {
        var scoresNullSurveyItems = 0
        var ranksNullSurveyItems = 0

        if (chartDataResponseResults.length > 4) {
          options.xAxis[0].labels.enabled = false
        }

        var maxScore = _.max(chartDataResponseResults, function (resultItem) {
          return resultItem.score
        })

        vm.serviceName = chartDataResponseResults[0].fusionServiceName

        chart.yAxis[0].update({
          max: maxScore.score,
          min: 0
        })

        if (chartDataResponseResults.length >= options.colors.length) {
          var originalColorArray = angular.copy(options.colors)
          var timesToPushNewColors = chartDataResponseResults.length / options.colors.length
          for (var i = 0; i <= timesToPushNewColors; i++) {
            _.each(originalColorArray, function (colorItem) {
              options.colors.push(colorItem)
            })
          }
        }

        chartDataResponseResults = _.sortBy(chartDataResponseResults, '-reportName')
        Highcharts.seriesTypes.bar.prototype.pointAttrToOptions.dashstyle = 'dashStyle'
        options.series.push({
          name: 'Non-Zero Results',
          borderColor: 'gray',
          borderWidth: 1,
          data: _.map(chartDataResponseResults, function (resultItem, index) {
            var showPeerGroupN = false
            var peerGroupN = fieldPeerGroupService.getPeerGroupNFromData(resultItem)
            var metricDataType = resultItem.score
            var columnColor = options.colors[index]
            var dash = ''
            var label = resultItem.reportName
            const fakeChartBar = {
              columnColor: 'white',
              metricDataType: DEFAULT_METRIC_DATA_TYPE,
              dash: 'dash'
            }

            if (metrics.isRank(metric)) {
              showPeerGroupN = fieldPeerGroupService.peerGroupNlessThanValueCompared(resultItem)
              metricDataType = resultItem.rank
              if (resultItem.rank === null) {
                ranksNullSurveyItems++
              }
            }

            if (metrics.isScore(metric)) {
              metricDataType = resultItem.score
              if (resultItem.score === null) {
                scoresNullSurveyItems++
              }
            }

            if (resultItem.reportName.search('Section') >= 0) {
              label = resultItem.reportName + ' Section'
            }

            if (resultItem.reportName.search('Domain') >= 0) {
              label = resultItem.reportName + ' Domain'
            }
            if (metricDataType === 0 || showPeerGroupN) {
              columnColor = fakeChartBar.columnColor
              metricDataType = fakeChartBar.metricDataType
              dash = fakeChartBar.dash
            }
            return {
              name: label,
              y: metricDataType,
              surveyItemType: resultItem.reportName,
              nVal: resultItem.numberOfSurveys,
              peerGroupN: peerGroupN,
              showPeerGroupN: showPeerGroupN,
              color: columnColor,
              metric: metric.name,
              borderColor: 'gray',
              borderWidth: 1,
              dashStyle: dash
            }
          })
        })

        if (metrics.isScore(metric) && chartDataResponseResults.length === scoresNullSurveyItems) {
          vm.surveyDataAvailable = false
        } else if (metrics.isRank(metric) && chartDataResponseResults.length === ranksNullSurveyItems) {
          vm.surveyDataAvailable = false
          vm.resultData = peergroup.getPeerGroupFromResults(chartDataResponseResults)
        }

        options.yAxis[0].title.text = $filter('titleCase')(metric.name)
        options.tooltip.valueDecimals = service.getDecimalPlaces(metric)
        options.yAxis[0].title.offset = service.getTitleOffset(options.yAxis[0].title.text)
        options.yAxis[0].labels.format = service.getLabelFormat(metric)

        chart = new Highcharts.Chart(options)

        $interval(function () {
          var chart = $('#chart' + vm.widgetId).highcharts()
          if (chart) {
            chart.reflow()
          }
        }, 1000)
      } else {
        if (vm.requestTimeout !== true) {
          vm.surveyDataAvailable = false
        }
        vm.serviceName = widgetDetail.services[0].serviceName
      }
    }

    return {
      baseConfiguration: baseConfiguration,
      configureChartOptions: configureChartOptions
    }
  }
])
