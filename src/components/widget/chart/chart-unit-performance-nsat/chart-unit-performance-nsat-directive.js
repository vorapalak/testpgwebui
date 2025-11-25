'use strict'

angular.module('chartUnitPerformanceNsatModule').directive('chartUnitPerformanceNsat', [function () {
  return {
    restrict: 'A',
    scope: {
      'widgetId': '@',
      'chartNsatSoiPanel': '=',
      'widgetPeergroup': '='
    },
    templateUrl: 'components/widget/chart/chart-unit-performance-nsat/chart-unit-performance-nsat.html',
    controller: 'UnitPerformanceNsatController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: function (scope, elem, attrs) {
      var widgetId = attrs.widgetId
      angular.element(document.getElementById('chart')).attr('id', 'chart' + widgetId)
    }
  }
}])

angular.module('chartUnitPerformanceNsatModule').controller('UnitPerformanceNsatController', [
  '$scope',
  '$timeout',
  '$interval',
  'chartNpsDataApi',
  '$filter',
  'chartUnitPerformanceNsatService',
  '$sessionStorage',
  '$state',
  function (
    $scope,
    $timeout,
    $interval,
    chartNpsDataApi,
    $filter,
    chartUnitPerformanceNsatService,
    $sessionStorage,
    $state
  ) {
    var vm = this
    vm.unitPerformanceNsatResultAvailable = false
    vm.noDataMessage = 'No data has been returned. Please review your widget settings.'
    var clientId = $sessionStorage.userProfile.clientId
    var drilldownCategories = new Map()
    var unitPerformanceNsatDefaultObject

    // Setting default/baseline chart configurations
    vm.unitPerformanceNsatChartConfig = {
      options: {
        chart: {
          height: 290,
          loading: true,
          marginTop: 70,
          marginLeft: 225,
          backgroundColor: '#FFFFFF',
          spacingBottom: 10,
          events: {
            drilldown: function (e) {
              this.xAxis[0].categories = drilldownCategories.get(parseInt(e.seriesOptions.id.split('-')[0].substring(1)))
              vm.chartNsatSoiPanel.hideChevron = true
              vm.chartNsatSoiPanel.closeSoiPanel = true
            },
            drillup: function (e) {
              this.xAxis[0].categories = drilldownCategories.get('parentCategories')
              vm.chartNsatSoiPanel.hideChevron = false
              vm.chartNsatSoiPanel.closeSoiPanel = true
            }
          },
          style: {
            fontFamily: 'Roboto'
          },
          plotOptions: {
            series: {
              stacking: ''
            }
          }
        },
        exporting: {
          sourceWidth: 1200,
          sourceHeight: 300,
          scale: 2,
          allowHTML: true,
          buttons: {
            contextButton: {
              menuItems: [{
                textKey: 'printChart',
                text: 'Print Current View',
                onclick: function () {
                  this.print()
                }
              },
              {
                text: 'Create PDF Graph',
                onclick: function () {
                  $state.go('ndnqi-export')
                }
              }]
            }

          },
          chartOptions: {
            title: { text: '' }
          }
        },
        title: {
          text: '',
          style: {
            fontSize: 14,
            marginTop: 50,
            color: '#555555'
          }
        },
        legend: {
          align: 'left',
          verticalAlign: 'bottom',
          layout: 'vertical',
          x: 10,
          y: 0,
          enabled: true,
          symbolHeight: 13,
          symbolWidth: 16,
          itemStyle: {
            fontSize: '13',
            marginLeft: '13px',
            color: '#555555',
            distance: 70
          }
        },
        subtitle: {
          text: '',
          style: {
            fontSize: 14,
            marginTop: 50,
            color: '#555555'
          }
        },
        xAxis: [{
          categories: [],
          labels: {
            align: 'center',
            x: 0,
            y: 15,
            overflow: 'justify',
            useHTML: true,
            defer: false,
            enabled: true,
            style: {
              textOverflow: 'none'
            },
            formatter: function () {
              var yValue = ''
              var currentX = this.value
              var xIndex = _.findIndex(this.chart.xAxis[0].categories, function (catItem) {// eslint-disable-line
                return catItem == currentX// eslint-disable-line
              })

              var getY = function (series) {
                if (series == undefined || series.length == 0) {// eslint-disable-line
                  return ''
                }
                _.each(series.points, function (point) {
                  if (point.x == xIndex) {// eslint-disable-line
                    yValue = $filter('twoDecimalPointNumber')(point.y, 2)
                  }
                })
                return yValue
              }

              // Added class="stopDrilldown" to disable click on xAxis labels
              var dataTable = '<div class="stopDrilldown nsatUnitPerformanceDataTable" style="text-align:center"><div>' + this.value + '</div>'
              for (var i = 0; i < this.chart.series.length; i++) {
                dataTable += '<div>' + getY(this.chart.series[i]) + '</div>'
              }
              dataTable += '</div>'
              return dataTable
            }
          }
        }],
        yAxis: {
          title: {
            x: -20,
            enabled: true,
            text: '',
            style: {
              fontWeight: 'normal'
            }
          },
          labels: {
            align: 'left',
            x: -20,
            y: 8
          }
        },
        labels: {
          items: [{
            html: '',
            style: {
              left: '0px',
              top: '18px',
              color: 'black',
              fontSize: '8'
            }
          }]
        },
        credits: {
          enabled: false
        },
        loading: false,
        lang: {
          drillUpText: ''
        }
      },
      size: {},
      series: [],
      drilldown: {
        series: []
      }
    }

    $scope.$on('nsat-unit-perf-scent-widget-object-changed', function (event, unitPerformanceNsatScentService) {
      vm.unitPerformanceNsatResultAvailable = false
      vm.noDataMessage = ''
      vm.widgetPeergroup = ''
      unitPerformanceNsatDefaultObject = unitPerformanceNsatScentService.nsatUnitPerfScentWidgetObjectPrepared
      if (typeof unitPerformanceNsatDefaultObject !== 'undefined' && unitPerformanceNsatDefaultObject !== null) {
        callNsatChartApi(unitPerformanceNsatDefaultObject)
      } else {
        console.log('No default configurations')
      }
    })

    function callNsatChartApi (unitPerformanceNsatDefaultObject) {
      chartLoader()
      if (typeof unitPerformanceNsatDefaultObject.benchmark !== 'undefined' && unitPerformanceNsatDefaultObject.benchmark !== null && typeof unitPerformanceNsatDefaultObject.benchmark.id !== 'undefined' &&
       typeof unitPerformanceNsatDefaultObject.metric !== 'undefined' && unitPerformanceNsatDefaultObject.metric !== null && typeof unitPerformanceNsatDefaultObject.metric.name !== 'undefined' && unitPerformanceNsatDefaultObject.metric.name.length > 0 &&
       typeof unitPerformanceNsatDefaultObject.categories !== 'undefined' && unitPerformanceNsatDefaultObject.categories !== null && unitPerformanceNsatDefaultObject.categories.length > 0 &&
       typeof unitPerformanceNsatDefaultObject.unitType !== 'undefined' && unitPerformanceNsatDefaultObject.unitType !== null && typeof unitPerformanceNsatDefaultObject.unitType.id !== 'undefined' &&
       typeof unitPerformanceNsatDefaultObject.units !== 'undefined' && unitPerformanceNsatDefaultObject.units !== null && unitPerformanceNsatDefaultObject.units.length > 0) {
        // TODO: Need to match parameters of Request Body with pxWidgetData end point
        chartNpsDataApi.getUnitPerformanceWidgetData({
          chartName: 'nsatunitperformance'
        }, {
          'ClientId': clientId,
          'ComparisonGroupId': unitPerformanceNsatDefaultObject.benchmark.id,
          'Metric': unitPerformanceNsatDefaultObject.metric.name,
          'SubscaleIds': chartUnitPerformanceNsatService.getCategoryIds(unitPerformanceNsatDefaultObject.categories),
          'UnitIds': chartUnitPerformanceNsatService.getUnitIds(unitPerformanceNsatDefaultObject.units),
          'UnitTypeId': unitPerformanceNsatDefaultObject.unitType.id
        }).$promise.then(function (data) {
          // console.log('success chartNpsDataApi attempting to call');
          if (typeof data.response !== 'undefined' && data.response !== null) {
            vm.chartLoading = false
            vm.unitPerformanceNsatResultAvailable = true
            vm.widgetPeergroup = chartUnitPerformanceNsatService.getPeerGroup(data.response.categories)
            configureNsatUnitPerformanceChartOptions(data.response)
          } else {
            vm.chartLoading = false
            vm.noDataMessage = 'No data has been returned. Please review your widget settings.'
            console.log('Data not returned from widget data endpoint')
          }
        }, function (error) {// eslint-disable-line
          vm.chartLoading = false
          vm.noDataMessage = 'No data has been returned. Please review your widget settings.'
          console.log('API error from widget data endpoint')
        })
      } else {
        vm.chartLoading = false
        vm.noDataMessage = 'No data has been returned. Please review your widget settings.'
        console.log('No default configurations to send request')
      }
    };

    function configureNsatUnitPerformanceChartOptions (unitPerformanceNsatData) {
      var chartData = {}
      chartData.overallCategoryData = chartUnitPerformanceNsatService.parseUnitPerformanceNsatData(unitPerformanceNsatData.categories)
      chartData.drilldownCategoryData = new Map()
      _.each(unitPerformanceNsatData.categories, function (category) {
        chartData.drilldownCategoryData.set(category.measure.measureId, chartUnitPerformanceNsatService.parseUnitPerformanceNsatData(category.measureScores))
      })
      drilldownCategories.set('parentCategories', chartData.overallCategoryData.measures)
      chartData.drilldownCategoryData.forEach(function (chartDrilldownData, key) {
        drilldownCategories.set(key, chartDrilldownData.measures)
      })

      var chart = $('#chart' + vm.widgetId).highcharts()// eslint-disable-line
      var options = chart.options
      options.series = []

      var chartSeries = []

      var peerGroupDataPoints = chartData.overallCategoryData.peerGroupScore.map(function (peerGroupScore) {
        return {
          'name': peerGroupScore.measure,
          'y': peerGroupScore.value,
          'drilldown': peerGroupScore.drilldown
        }
      })

      var colors = ['#9987b9', '#3F3F3F', '#9A8B7D', '#2E7D32'];
      var i = 0
      // dynamically add more colors based on the length of the results
      if (chartData.overallCategoryData.unitScores.length > colors.length) {
        var originalColorArray = angular.copy(colors)
        var timesToPushNewColors = chartData.overallCategoryData.unitScores.length / colors.length
        for (var i = 0; i <= timesToPushNewColors; i++) {// eslint-disable-line
          _.each(originalColorArray, function (colorItem) {
            colors.push(colorItem)
          })
        }
      };

      // Sending Unit Scores and Peergroup scores for all categories to chart
      chartData.overallCategoryData.unitScores.forEach(function (unitscore, unitId) {
        var unitData = {
          type: 'column',
          tooltip: {
            pointFormatter: function () {
              return '<div>' + this.series.name + ': ' + '<b>' + $filter('twoDecimalPointNumber')(this.y, 2) + '</b></div>'
            },
            shared: true
          },
          color: colors[i++],
          name: chartUnitPerformanceNsatService.getUnitNameById(unitPerformanceNsatDefaultObject.units, unitId),
          data: []
        }
        _.each(unitscore, function (point, index) {
          unitData.data.push({ name: point.measure, y: point.value, drilldown: point.drilldown })
        })
        chartSeries.push(unitData)
      })

      chartSeries.push({
        type: 'spline',
        color: '#F27D58',
        valueDecimals: 2,
        marker: {
          lineWidth: 0.8,
          lineColor: '#F27D58',
          fillColor: 'white',
          symbol: 'circle'
        },
        tooltip: {
          pointFormatter: function () {
            return '<div>' + vm.widgetPeergroup + ': ' + '<b>' + $filter('twoDecimalPointNumber')(this.y, 2) + '</b></div>'
          },
          shared: true
        },
        name: 'NDNQI Peer Group',
        data: peerGroupDataPoints
      })

      options.series = chartSeries

      // Configuring drilldown options
      options.drilldown = {
        activeAxisLabelStyle: {
          cursor: 'default',
          color: '#0d233a',
          fontWeight: 'unbold',
          textDecoration: 'none'
        },
        activeDataLabelStyle: {
          cursor: 'default',
          color: '#0d233a',
          fontWeight: 'bold',
          textDecoration: 'none'
        },
        allowPointDrilldown: false,
        series: []
      }

      // Sending scores to drilldown chart
      chartData.drilldownCategoryData.forEach(function (drilldownData, parentMeasureId) {
        drilldownData.unitScores.forEach(function (unitscores, unitId) {
          var id = 'u' + parentMeasureId + '-' + unitId
          var data = []
          _.each(unitscores, function (score) {
            data.push([score.measure, score.value])
          })
          options.drilldown.series.push({
            'id': id,
            'type': 'column',
            'tooltip': {
              'pointFormatter': function () {
                return '<div>' + this.series.name + ': ' + '<b>' + $filter('twoDecimalPointNumber')(this.y, 2) + '</b></div>'
              },
              'shared': true
            },
            'name': chartUnitPerformanceNsatService.getUnitNameById(unitPerformanceNsatDefaultObject.units, unitId),
            'data': data
          })
        })

        var id = 'p' + parentMeasureId + '-' + drilldownData.peerGroupScore[0].peerGroupId
        var data = []
        _.each(drilldownData.peerGroupScore, function (score) {
          data.push([score.measure, score.value])
        })
        options.drilldown.series.push({
          'id': id,
          'name': 'Peer Group',
          'type': 'spline',
          'color': '#F27D58',
          'valueDecimals': 2,
          'marker': {
            'lineWidth': 0.8,
            'lineColor': '#F27D58',
            'fillColor': 'white',
            'symbol': 'circle'
          },
          'tooltip': {
            'pointFormatter': function () {
              return '<div>' + vm.widgetPeergroup + ': <b>' + $filter('twoDecimalPointNumber')(this.y, 2) + '</b></div>'
            },
            'shared': true
          },
          'data': data
        })
      })

      // Configuring title, xAxis and yAxis labels
      options.title.text = 'Nurse Satisfaction - ' + vm.widgetPeergroup + ' ' + unitPerformanceNsatDefaultObject.metric.name
      options.subtitle.text = unitPerformanceNsatDefaultObject.unitType.name + ', Nurse Satisfaction' + ', ' + unitPerformanceNsatData.year
      options.xAxis[0].categories = drilldownCategories.get('parentCategories')
      options.yAxis[0].title.text = 'Unit Mean'
      options.lang.drillUpText = '< Back to Overall Category Mean'

      chart = new Highcharts.Chart(options)// eslint-disable-line

      $interval(function () {
        var chart = $('#chart' + vm.widgetId).highcharts()// eslint-disable-line
        if (chart) {
          chart.reflow()
          chart.redraw()
          // Disabling xAxis labels click
          $('.stopDrilldown').each(function (i, element) {// eslint-disable-line
            $(element).on('click', function (e) {// eslint-disable-line
              e.stopPropagation()
            })
          })
          // Disabling click on spline path and points
          $('.highcharts-series:last').on('click', function (e) {// eslint-disable-line
            e.stopPropagation()
          })
          $('.highcharts-markers:last').on('click', function (e) {// eslint-disable-line
            e.stopPropagation()
          })
        }
      }, 1000)
    };

    function chartLoader () {
      vm.chartLoading = true
      vm.unitPerformanceResultAvailable = false
      vm.noDataMessage = ''
    };
  }
])
