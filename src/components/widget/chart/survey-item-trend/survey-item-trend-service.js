/* global $, Highcharts */
'use strict'
angular.module('chart.surveyItemTrend.service', [
  'utilityModule',
  'chartsModule.common.states',
  'chartsModule.common.messages'
])
.factory('surveyItemTrendService', [
  '$filter',
  'metrics',
  'surveyItemTrendServiceMetricPointFormat',
  'widgetState',
  'peergroup',
  function ($filter, metrics, metricPointFormat, widgetState, peergroup) {
    function getSiTrendWidgetConfiguration () {
      var SiTrendWidgetConfiguration = {}

      // MOCK DATA
      SiTrendWidgetConfiguration = {
        'WidgetId': 0,
        'Name': 'Survey Item Trend',
        'Description': 'description not provided',
        'WidgetType': 'Survey Item Trend',
        'ChartType': 'Line',
        'WidgetTimeframe': 'Last Month',
        'DateFrom': '2015-09-23T18:42:27.332Z',
        'DateTo': '2015-09-23T18:42:27.332Z',
        'DateType': 'Received Date',
        'Benchmark': ['All Respondents'],
        'PeerGroups': ['All U.S. Facilites'],
        'MinimumN': 0,
        'IsCmsView': true,
        'IsCalibrated': true,
        'MinimumY': 0,
        'MaximumY': 100,
        'DashboardWidget': {
          'DashboardId': 5,
          'WidgetId': 0,
          'RowStart': 1,
          'ColumnStart': 1,
          'RowSpan': 1,
          'ColumnSpan': 1
        },
        'ServiceIds': [
          1
        ],
        'Services': ['AS'],
        'SiteIds': [
          1, 2, 3, 4
        ],
        'AllSites': true,
        'Sites': [],
        'Filters': [{
          'WidgetId': 0,
          'FilterId': 81912,
          'Value': 'string',
          'RangeFrom': 'string',
          'RangeTo': 'string'
        }],
        'SurveyItemIds': [76189],
        'SurveyItems': ['PG Overall'],
        'SurveyItemSections': [{
          'SurveyItemSectionId': 1,
          'SurveyItemSectionTypeId': 2
        }, {
          'SurveyItemSectionId': 2,
          'SurveyItemSectionTypeId': 2
        }],
        'Breakouts': [{
          'BreakoutId': 1,
          'BreakoutTypeId': 1,
          'BreakoutType': 'Survey Item'
        }],
        'MetricIds': [1],
        'Metrics': ['Top Box Score']
      }

      return SiTrendWidgetConfiguration
    }

    // Returns default/baseline chart configuration that we will add options to later
    function getSurveyItemConfiguration () {
      var defaultSiTrendChartConfiguration

      defaultSiTrendChartConfiguration = {
        options: {
          chart: {
            type: 'line',
            height: 160,
            marginTop: 22,
            marginLeft: 52,
            backgroundColor: 'rgba(255, 255, 255, 0.01)',
            events: {
              load: function () {
                var label = this.renderer.label('Chart loading', $(this.container).width() / 2, 55)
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
            enabled: false
          },
          credits: { enabled: false },
          exporting: { enabled: false },
          title: { text: '' },
          plotOptions: {
            spline: {
              marker: {
                enabled: true
              }
            },
            line: {
              marker: {
                enabled: true,
                fillColor: '#FFFFFF',
                lineWidth: 2,
                lineColor: null,
                symbol: 'circle'
              }
            },
            column: {
              pointPadding: 0.1,
              grouping: false,
              borderWidth: 0,
              maxPadding: 0.1,
              marker: {
                enabled: true
              }
            },
            series: {
              marker: {
                fillColor: '#FFFFFF',
                lineWidth: 2,
                lineColor: null,
                symbol: 'circle'
              },
              linewidth: 3
            }
          },
          xAxis: {
            categories: [],
            labels: {
              padding: 3,
              y: 10,

              style: {
                fontSize: '9px',
                fontColor: 'gray',
                fontWeight: 'normal',
                whiteSpace: 'nowrap'
              }
            }

          },
          yAxis: {
            tickPositioner: function (min, max) {
              var trueMin = min
              var trueMax = max

              if (min <= 1) {
                trueMin = 0
              } else {
                trueMin = Math.floor(min)
              }

              if (max >= 99) {
                trueMax = 100
              } else {
                trueMax = Math.ceil(max)
              }

              var midPoint = Math.round((trueMin + trueMax) / 2)
              return [trueMin, midPoint, trueMax]
            },
            labels: {},
            title: {
              text: 'Top Box Score',
              align: 'high',
              offset: 0,
              fontSize: '14px',
              rotation: 0,
              x: 3,
              y: -12
            },
            plotLines: [{
              value: 0,
              width: 1,
              color: '#808080'
            }]
          },
          tooltip: {
            labels: {},
            backgroundColor: '#FFFFFF',
            borderWidth: 3,
            headerFormat: '',
            style: {
              padding: 2,
              fontSize: '14px',
              color: '#000',
              fontFamily: 'Arial'
            }
          }
        },
        series: []

      }

      return defaultSiTrendChartConfiguration
    }

    function hasSurveyDataAvailable (metric, resultCount, nullScoresCount, nullRanksCount) {
      if (metrics.isScore(metric)) return resultCount > nullScoresCount
      return resultCount > nullRanksCount
    }

    function getMetricDecimalPlaces (metric) {
      if (metrics.isRank(metric)) return 0
      return 2
    }

    function getMetricFormat (metric) {
      if (metrics.isTopBoxScore(metric)) return '{value}%'
      return '{value}'
    }

    function getPointFormat (metric) {
      var metricLabel = $filter('titleCase')(metric.name)

      if (metrics.isRank(metric)) return metricPointFormat.rank(metricLabel)
      if (metrics.isMeanScore(metric)) return metricPointFormat.meanScore(metricLabel)
      return metricPointFormat.topBoxScore(metricLabel)
    }

    function getAxisLabelOffset (label) {
      return -label.length * 3
    }

    function showHideQuestionInChart (chart, question) {
      chart.series.forEach(function (serie) {
        if (serie.name === question.name) { // found a match
          question.selected = !question.selected

          if (serie.visible) {
            question.color = 'lightgray'
            serie.hide()
          } else {
            serie.show()
            question.color = 'black'
          }
        }
      })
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
      getSiTrendWidgetConfiguration: getSiTrendWidgetConfiguration,
      getSurveyItemConfiguration: getSurveyItemConfiguration,
      getMetricDecimalPlaces: getMetricDecimalPlaces,
      getMetricFormat: getMetricFormat,
      getPointFormat: getPointFormat,
      hasSurveyDataAvailable: hasSurveyDataAvailable,
      getAxisLabelOffset: getAxisLabelOffset,
      showHideQuestionInChart: showHideQuestionInChart,
      calculateEndState: calculateEndState
    }
  }
])
.factory('surveyItemTrendServiceMetricPointFormat', [function () {
  function rankFormat (metricLabel) {
    return (
      '<strong>{series.name}</strong> <br/>' +
      metricLabel +
      ' <strong>{point.y}</strong> <br/> ' +
      'n={point.nVal}<br/> ' +
      '{point.NVal}<br/> ' +
      '<span>Benchmarking Period:</span> <br/> ' +
      '<strong>{point.benchmarkPeriodBegin} - {point.benchmarkPeriodEnd}</strong>'
    )
  }

  function scoreFormat (metricLabel, format) {
    return (
      '<strong>{series.name}</strong> <br/>' + metricLabel +
      ' <strong>{point.y}' + format + '<strong><br/> n = <strong>{point.nVal}</strong>'
    )
  }

  function meanScoreFormat (label) {
    return scoreFormat(label, '')
  }

  function topBoxScoreFormat (label) {
    return scoreFormat(label, '%')
  }

  return {
    rank: rankFormat,
    meanScore: meanScoreFormat,
    topBoxScore: topBoxScoreFormat
  }
}])
