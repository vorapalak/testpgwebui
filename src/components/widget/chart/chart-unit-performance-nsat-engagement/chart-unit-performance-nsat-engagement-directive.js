'use strict';

chartUnitPerformanceNsatEngagementModule.directive('chartUnitPerformanceNsatEngagement', [function () {
  return {
    restrict: 'A',
    scope: {
      'widgetId': '@',
      'chartNsatSoiPanel': '='
    },
    templateUrl: 'components/widget/chart/chart-unit-performance-nsat-engagement/chart-unit-performance-nsat-engagement.html',
    controller: 'UnitPerformanceNsatEngagementController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: function (scope, elem, attrs) {
      var widgetId = attrs.widgetId;
      angular.element(document.getElementById('chart')).attr('id', 'chart' + widgetId);
    },
  };
}]);

angular.module('chartUnitPerformanceNsatEngagementModule').controller('UnitPerformanceNsatEngagementController', [
  '$scope',
  '$interval',
  '$sessionStorage',
  'chartNpsDataApi',
  'chartUnitPerformanceNsatEngagementService',
  '$filter',
  '$state',
  function (
    $scope,
    $interval,
    $sessionStorage,
    chartNpsDataApi,
    chartUnitPerformanceNsatEngagementService,
    $filter,
    $state
  ) {
    var vm = this;
    vm.unitPerformanceNsatEngagementResultAvailable = false;
    vm.noDataMessage = "No data has been returned. Please review your widget settings.";

    var clientId = $sessionStorage.userProfile.clientId;
    var userId = $sessionStorage.userProfile.userId;
    var drilldownCategories = new Map();
    var unitPerformanceNsatEngagementDefaultObject;

    //Setting default/baseline chart configurations
    vm.unitPerformanceNsatEngagementChartConfig = {
      options: {
        chart: {
          height: 290,
          loading: true,
          marginTop: 40,
          marginLeft: 225,
          backgroundColor: '#FFFFFF',
          spacingBottom: 10,
          events: {
            drilldown: function (e) {
              this.xAxis[0].categories = drilldownCategories.get(parseInt(e.seriesOptions.id.split('-')[0].substring(1)));
              vm.chartNsatSoiPanel.hideChevron = true;
              vm.chartNsatSoiPanel.closeSoiPanel = true;

            },
            drillup: function (e) {
              this.xAxis[0].categories = drilldownCategories.get('parentCategories');
              vm.chartNsatSoiPanel.hideChevron = false;
              vm.chartNsatSoiPanel.closeSoiPanel = true;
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
                  this.print();
                }
              },
              {
                text: 'Create PDF Graph',
                onclick: function () {
                  $state.go('engagement-export', {hierarchyTypeKey: unitPerformanceNsatEngagementDefaultObject.hierarchyTypeKey})
                }
              }]
            }

          },
          chartOptions: {
            title: { text: '' }
          }
        },
        title: {
          text: ''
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
          },
        },
        subtitle: {
          text: '',
          y: 3,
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

              var yValue = '';
              var currentX = this.value;
              var xIndex = _.findIndex(this.chart.xAxis[0].categories, function (catItem) {
                return catItem == currentX;
              })

              var getY = function (series) {
                if (series == undefined || series.length == 0) {
                  return "";
                }
                _.each(series.points, function (point) {
                  if (point.x == xIndex) {
                    yValue = $filter('twoDecimalPointNumberEng')(point, 2);
                  }
                });
                return yValue;
              }

              var xAxisLabel = this.value.length > 50 ? this.value.substr(0, 50) + "..." : this.value;

              //Added class="stopDrilldown" to disable click on xAxis labels
              var dataTable = '<div class="stopDrilldown nsatUnitPerformanceDataTable" style="text-align:center;"><div>' + xAxisLabel + '</div>';
              for (var i = 0; i < this.chart.series.length; i++) {
                dataTable += '<div>' + getY(this.chart.series[i]) + '</div>';
              }
              dataTable += '</div>';
              return dataTable;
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
        tooltip: {
          labels: {},
          headerFormat: '',
          backgroundColor: '#FFFFFF',
          borderWidth: 3,
          useHTML: true,
          style: {
            fontSize: '14px',
            color: '#000',
            padding: 2,
            fontFamily: 'Arial'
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
    };

    //Listening to broadcast envent from SOI panel 
    $scope.$on('nsat-engagement-unit-perf-scent-widget-object-changed', function (event, unitPerformanceNsatEngagementScentService) {
      vm.unitPerformanceNsatEngagementResultAvailable = false;
      vm.noDataMessage = "";

      unitPerformanceNsatEngagementDefaultObject = unitPerformanceNsatEngagementScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared;
      if (typeof unitPerformanceNsatEngagementDefaultObject !== 'undefined' && unitPerformanceNsatEngagementDefaultObject !== null) {
        callNsatChartApi(unitPerformanceNsatEngagementDefaultObject);
      } else {
        console.log('No default configurations');
      }
    });

    function callNsatChartApi(unitPerformanceNsatEngagementDefaultObject) {

      chartLoader();

      if (typeof unitPerformanceNsatEngagementDefaultObject.benchmark !== 'undefined' && unitPerformanceNsatEngagementDefaultObject.benchmark !== null && typeof unitPerformanceNsatEngagementDefaultObject.benchmark.id !== 'undefined' &&
        typeof unitPerformanceNsatEngagementDefaultObject.categories !== 'undefined' && unitPerformanceNsatEngagementDefaultObject.categories !== null && unitPerformanceNsatEngagementDefaultObject.categories.length > 0 &&
        typeof unitPerformanceNsatEngagementDefaultObject.units !== 'undefined' && unitPerformanceNsatEngagementDefaultObject.units !== null && unitPerformanceNsatEngagementDefaultObject.units.length > 0 &&
        typeof unitPerformanceNsatEngagementDefaultObject.nurseRole !== 'undefined' && unitPerformanceNsatEngagementDefaultObject.nurseRole !== null && typeof unitPerformanceNsatEngagementDefaultObject.nurseRole.roleId !== 'undefined') {

        var payLoad = {
          "ClientId": clientId,
          "UserId": userId,
          "NormId": unitPerformanceNsatEngagementDefaultObject.benchmark.id,
          "Categories": chartUnitPerformanceNsatEngagementService.getCategories(unitPerformanceNsatEngagementDefaultObject.categories),
          "Units": chartUnitPerformanceNsatEngagementService.getUnitIds(unitPerformanceNsatEngagementDefaultObject.units),
          // "RoleId"      : 2
          "RoleId": unitPerformanceNsatEngagementDefaultObject.nurseRole.roleId
        };

        chartNpsDataApi.getUnitPerformanceWidgetData({
          chartName: 'nsatengagementunitperformance'
        },
          payLoad
        ).$promise.then(function (data) {
          // If data
          if (typeof data.response !== 'undefined' && data.response !== null) {
            vm.chartLoading = false;
            vm.unitPerformanceNsatEngagementResultAvailable = true;
            configureNsatEngagementUnitPerformanceChartOptions(data.response);

            //If no data
          } else {
            vm.chartLoading = false;
            vm.noDataMessage = "No data has been returned. Please review your widget settings.";
            console.log('Data not returned from widget data endpoint');
          }

          //API error  
        }, function (error) {
          vm.chartLoading = false;
          vm.noDataMessage = "No data has been returned. Please review your widget settings.";
          console.log('API error from widget data endpoint');
        });

        //No default configurations from SOI panel
      } else {
        vm.chartLoading = false;
        vm.noDataMessage = "No data has been returned. Please review your widget settings.";
        console.log('No default configurations to send request');
      }

    };

    function configureNsatEngagementUnitPerformanceChartOptions(unitPerformanceNsatEngagementData) {

      var chartData = {};

      chartData.categoryData = chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementData(unitPerformanceNsatEngagementData.categories);
      chartData.drilldownSurveyItemsData = new Map();

      _.each(unitPerformanceNsatEngagementData.categories, function (category) {
        chartData.drilldownSurveyItemsData.set(category.categoryId, chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementDrilldownData(category.surveyItemScores));
      });

      var categoryNames = chartUnitPerformanceNsatEngagementService.getCategoryNames(unitPerformanceNsatEngagementDefaultObject.categories, chartData.categoryData.categoryIds);
      drilldownCategories.set('parentCategories', categoryNames);

      chartData.drilldownSurveyItemsData.forEach(function (chartDrilldownData, categoryId) {
        var surveyItemNames = chartUnitPerformanceNsatEngagementService.getSurveyItemNames(unitPerformanceNsatEngagementDefaultObject.categories, categoryId, chartDrilldownData.surveyItemIds);
        drilldownCategories.set(categoryId, surveyItemNames);
      });

      var chart = $('#chart' + vm.widgetId).highcharts();
      var options = chart.options;
      options.series = [];

      var chartSeries = [];

      var colors = ['#9987b9', '#3F3F3F', '#9A8B7D', '#2E7D32'];
      var i = 0;
      //dynamically add more colors based on the length of the results
      if (chartData.categoryData.unitScores.size > colors.length) {
        var originalColorArray = angular.copy(colors);
        var timesToPushNewColors = chartData.categoryData.unitScores.size / colors.length;
        for (var i = 0; i <= timesToPushNewColors; i++) {
          _.each(originalColorArray, function (colorItem) {
            colors.push(colorItem);
          })
        }
      };

      //Sending Unit Scores and norm scores for all categories to chart
      chartData.categoryData.unitScores.forEach(function (unitscore, unitId) {
        var unitName = chartUnitPerformanceNsatEngagementService.getUnitNameById(unitPerformanceNsatEngagementDefaultObject.units, unitId);
        var unitData = {
          type: 'column',
          tooltip: {
            pointFormatter: function () {
              return '<div>' + this.category + '<br/></div><div>' + unitName + ": " + '<b>' + $filter('twoDecimalPointNumberEng')(this, 2) + '</b></div>';
            },
            shared: true
          },
          color: colors[i++],
          name: unitName.length > 25 ? unitName.substr(0, 25) + "..." : unitName,
          data: []
        };

        _.each(unitscore, function (point, index) {

          var categoryName = chartUnitPerformanceNsatEngagementService.getCategoryNameById(unitPerformanceNsatEngagementDefaultObject.categories, point.categoryId);

          unitData.data.push({
            name: categoryName,
            y: point.value,
            surveyResponseCount: point.surveyResponseCount,
            surveyRespondentCount: point.surveyRespondentCount,
            sumPerformanceScore: point.sumPerformanceScore,
            drilldown: point.drilldown
          });

        });

        chartSeries.push(unitData);

      });

      var normDataPoints = chartData.categoryData.normScores.map(function (normScore) {

        var categoryName = chartUnitPerformanceNsatEngagementService.getCategoryNameById(unitPerformanceNsatEngagementDefaultObject.categories, normScore.categoryId);

        return {
          "normId": normScore.normId,
          "name": categoryName,
          "y": normScore.value,
          "drilldown": normScore.drilldown
        }

      });

      const nursingHierarchyRoleId = -1;
      var normName = chartUnitPerformanceNsatEngagementService.getNormNameById(unitPerformanceNsatEngagementDefaultObject.benchmark, normDataPoints.normId);
      var nurseRole = (unitPerformanceNsatEngagementDefaultObject.nurseRole.roleId !== nursingHierarchyRoleId) ? unitPerformanceNsatEngagementDefaultObject.nurseRole.roleName : '';
      chartSeries.push({
        type: 'spline',
        tooltip: {
          pointFormatter: function () {
            return '<div>' + this.category + '<br/></div><div>' + normName + ": " + '<b>' + $filter('twoDecimalPointNumberEng')(this, 2) + '</b></div>';
          },
          shared: true
        },
        color: '#F27D58',
        valueDecimals: 2,
        marker: {
          lineWidth: .8,
          lineColor: '#F27D58',
          fillColor: 'white',
          symbol: 'circle'
        },
        name: 'Engagement Peer Group',
        //for norm specific name swap for below
        //name: normName.length > 25 ? normName.substr(0,25) + "..." : normName,
        data: normDataPoints
      });

      options.series = chartSeries;

      //Configuring drilldown options
      options.drilldown = {
        activeAxisLabelStyle: {
          cursor: 'default',
          color: '#0d233a',
          fontWeight: 'unbold',
          textDecoration: 'none',
        },
        activeDataLabelStyle: {
          cursor: 'default',
          color: '#0d233a',
          fontWeight: 'bold',
          textDecoration: 'none'
        },
        allowPointDrilldown: false,
        series: []
      };

      //Sending scores to drilldown chart
      chartData.drilldownSurveyItemsData.forEach(function (drilldownData, categoryId) {

        drilldownData.unitScores.forEach(function (unitscores, unitId) {

          var drilldownUnitsId = 'u' + categoryId + '-' + unitId;
          var drilldownUnitsdata = [];
          var drilldownUnitName = chartUnitPerformanceNsatEngagementService.getUnitNameById(unitPerformanceNsatEngagementDefaultObject.units, unitId);

          _.each(unitscores, function (score) {
            var surveyItemName = chartUnitPerformanceNsatEngagementService.getSurveyItemNameById(unitPerformanceNsatEngagementDefaultObject.categories, categoryId, score.surveyItemId);
            drilldownUnitsdata.push([
              surveyItemName,
              score.value,
              score.surveyResponseCount,
              score.surveyRespondentCount,
              score.sumPerformanceScore
            ]);
          });

          options.drilldown.series.push({
            'id': drilldownUnitsId,
            'type': 'column',
            'tooltip': {
              'pointFormatter': function () {
                return '<div>' + this.category + '<br/></div><div>' + drilldownUnitName + ": " + '<b>' + $filter('twoDecimalPointNumberEng')(this, 2) + '</b></div>';
              },
              shared: true
            },
            'name': drilldownUnitName.length > 25 ? drilldownUnitName.substr(0, 25) + "..." : drilldownUnitName,
            'data': drilldownUnitsdata
          });

        });

        var id = 'p' + categoryId + '-' + drilldownData.normScores[0].normId;
        var data = [];

        _.each(drilldownData.normScores, function (score) {

          var surveyItemName = chartUnitPerformanceNsatEngagementService.getSurveyItemNameById(unitPerformanceNsatEngagementDefaultObject.categories, categoryId, score.surveyItemId);

          data.push([
            surveyItemName,
            score.value
          ]);

        });

        var drilldownNormName = chartUnitPerformanceNsatEngagementService.getNormNameById(unitPerformanceNsatEngagementDefaultObject.benchmark, drilldownData.normScores[0].normId);

        options.drilldown.series.push({
          'id': id,
          'name': drilldownNormName.length > 25 ? drilldownNormName.substr(0, 25) + "..." : drilldownNormName,
          'type': 'spline',
          'tooltip': {
            'pointFormatter': function () {
              return '<div>' + this.category + '<br/></div><div>' + drilldownNormName + ": " + '<b>' + $filter('twoDecimalPointNumberEng')(this, 2) + '</b></div>';
            },
            shared: true
          },
          'color': '#F27D58',
          'valueDecimals': 2,
          'marker': {
            'lineWidth': .8,
            'lineColor': '#F27D58',
            'fillColor': 'white',
            'symbol': 'circle'
          },
          'data': data
        });

      });

      //Configuring title, xAxis and yAxis labels
      options.subtitle.text = 'Nurse Satisfaction ' + unitPerformanceNsatEngagementData.year + ' - ' + normName + '<br />' + nurseRole;
      options.xAxis[0].categories = drilldownCategories.get('parentCategories');
      options.yAxis[0].title.text = "Unit Mean";
      options.lang.drillUpText = '< Back to Overall Category Mean';

      chart = new Highcharts.Chart(options);

      $interval(function () {
        var chart = $('#chart' + vm.widgetId).highcharts();
        if (chart) {
          chart.reflow();
          chart.redraw();
          //Disabling xAxis labels click
          $('.stopDrilldown').each(function (i, element) {
            $(element).on('click', function (e) {
              e.stopPropagation();
            });
          });
          //Disabling click on spline path and points
          $('.highcharts-series:last').on('click', function (e) {
            e.stopPropagation();
          });
          $('.highcharts-markers:last').on('click', function (e) {
            e.stopPropagation();
          });
        }
      }, 1000);

    };

    function chartLoader() {
      vm.chartLoading = true;
      vm.unitPerformanceNsatEngagementResultAvailable = false;
      vm.noDataMessage = '';
    };
  }
]);
