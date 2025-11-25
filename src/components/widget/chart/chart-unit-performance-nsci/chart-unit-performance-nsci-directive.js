'use strict';

angular.module('chartUnitPerformanceNsciModule').directive('chartUnitPerformanceNsci', [function() {
  return {
    restrict: 'A',
    scope: {
      'widgetId': '@',
      'widgetPeergroup': '='
    },
    templateUrl: 'components/widget/chart/chart-unit-performance-nsci/chart-unit-performance-nsci.html',
    controller: 'UnitPerformanceNsciController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: function(scope, elem, attrs) {
      var widgetId = attrs.widgetId;
      angular.element(document.getElementById('chart')).attr('id', 'chart' + widgetId);
    },
  };
}]);

angular.module('chartUnitPerformanceNsciModule').controller('UnitPerformanceNsciController',
  [
            '$scope',
            '$interval',
            'chartNpsDataApi',
            'unitPerformanceNsciService',
            '$filter',
            '$sessionStorage',
  function(
            $scope,
            $interval,
            chartNpsDataApi,
            unitPerformanceNsciService,
            $filter,
            $sessionStorage
          )
  {

    var vm = this;

    vm.unitPerformanceResultAvailable = false;
    vm.noDataMessage = "No data has been returned. Please review your widget settings.";

    var accountId, chartConfig;

    //Getting default/baseline chart configurations
    $scope.chartConfig = unitPerformanceNsciService.getUnitPerformanceChartConfiguration();


    function init(unitPerfScentService){
      
      vm.unitPerformanceResultAvailable = false;
      vm.noDataMessage = "";
      vm.widgetPeergroup = "";

      accountId   = $sessionStorage.accountSelected.accountId;
      chartConfig = unitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared;

      if (typeof chartConfig !== 'undefined' && chartConfig !== null) {
        var unitIdsArr = unitPerformanceNsciService.getUnitIdArray(chartConfig.units);
      } else {
        vm.unitPerformanceResultAvailable = false;
      }

      var payLoad = {
        "ClientId"          : $sessionStorage.userProfile.clientId,
        "ComparisonGroupId" : chartConfig.benchmark.id,
        "Metric"            : chartConfig.metric.name,
        "MeasureId"         : chartConfig.measure.id,
        "UnitTypeId"        : chartConfig.unitType.id,
        "UnitIds"           : unitIdsArr
      };
      callChartApi(payLoad);
    }

    $scope.$on('nsci-unit-perf-scent-widget-object-changed', function(event, nsciUnitPerfScentService) {
      vm.widgetPeergroup = '';
      init(nsciUnitPerfScentService);
    });

    function callChartApi(payLoadInput) {
      chartLoader();
      // If benchmark
      if (
          (typeof chartConfig.benchmark   !== 'undefined' && chartConfig.benchmark  !== null)
         ) {

        chartNpsDataApi.getUnitPerformanceWidgetData({
          chartName: 'NsciUnitPerformance'
        }, 
        payLoadInput
        ).$promise.then(function(data) {
          // If data
          if (typeof data.response !== 'undefined' && data.response !== null) {
            vm.chartLoading = false;
            vm.unitPerformanceResultAvailable = true;
            vm.widgetPeergroup = unitPerformanceNsciService.getPeerGroupName(data.response.quarters);
            configureUnitPerformanceChartOptions(data.response);            

          // if no data 
          } else {
            vm.chartLoading = false;
            vm.noDataMessage = "No data has been returned. Please review your widget settings.";
            console.log('Data not returned from widget data endpoint');
          }

        // API error
        }, function(error) {
          vm.chartLoading = false;
          vm.noDataMessage = "No data has been returned. Please review your widget settings.";
          console.log('API error from widget data endpoint');
        });
      } else {
        vm.chartLoading = false;
        vm.noDataMessage = "No data has been returned. Please review your widget settings.";
        console.log('No default configurations to send request');
      }
    }


    function configureUnitPerformanceChartOptions(unitPerformanceResponse) {
      var chart = $('#chart' + vm.widgetId).highcharts();
      var options = chart.options;
      options.series = [];

      var unitSeriesMap       = unitPerformanceNsciService.getUnitSeriesMap(unitPerformanceResponse.quarters);
      var peerGroupSeriesData = unitPerformanceNsciService.getPeerGroupSeriesData(unitPerformanceResponse.quarters); //[30.3, 30.3, 30.3, 30.3, 30.3, 30.3, 25.3, 30.3];
      var quarterLabels = [];

      _.each(unitPerformanceResponse.quarters, function(quarterItem) {
        quarterLabels.push(quarterItem.quarter.label);
      });

      var colors = ['#9987b9', '#3F3F3F', '#9A8B7D', '#2E7D32'];
      var i = 0;
      //dynamically add more colors based on the length of the results
      if (unitSeriesMap.length > colors.length) {
        var originalColorArray = angular.copy(colors);
        var timesToPushNewColors = unitSeriesMap.length / colors.length;
        for (var i = 0; i <= timesToPushNewColors; i++) {
          _.each(originalColorArray, function(colorItem) {
            colors.push(colorItem);
          })
        }
      };

      //Sending Unit Scores for all quarters to chart
      var chartSeries = [];
      unitSeriesMap.forEach(function(scoreItem, unitId) {
        chartSeries.push({
          type: 'column',
          name: unitPerformanceNsciService.getUnitNameById(chartConfig.units,unitId),
          color: colors[i++],
          data: scoreItem.scoreList,
          tooltip: {
            pointFormatter: function(){
              return '<div>' + this.series.name + ": " + '<b>' + $filter('twoDecimalPointNumber')(this.y,2) + '</b></div>';
            },
            shared: true
          }
        });
      });

      //Sending PeerGroup Scores for all quarters to chart
      chartSeries.push({
        type: 'spline',
        color: '#F27D58',
        name: 'NDNQI Peer Group',
        valueDecimals: 2,
        data: peerGroupSeriesData,
        marker: {
          lineWidth: .8,
          lineColor: '#F27D58',
          fillColor: 'white',
          symbol: 'circle'
        },
        tooltip: {
            pointFormatter: function(){
              return '<div>' + vm.widgetPeergroup + ': <b>' + $filter('twoDecimalPointNumber')(this.y,2) + '</b></div>'
            },
            shared: true
        }
      });
      options.series = chartSeries;

      //Configuring title, xAxis and yAxis labels
      options.title.text = 'Nurse Sensitive Clinical Indicators - ' + vm.widgetPeergroup + ' ' + chartConfig.metric.name
      options.subtitle.text = chartConfig.unitType.name + ' - ' + chartConfig.measure.name;
      options.xAxis[0].categories = quarterLabels;
      options.yAxis[0].title.text = chartConfig.measure.name;

      chart = new Highcharts.Chart(options);

      
      var xAxisDiv = $('.highcharts-xaxis-labels');
      xAxisDiv.addClass('px-chart-xaxis-labels')

      $interval(function() {
        var chart = $('#chart' + vm.widgetId).highcharts();
        if (chart) {
          chart.reflow();
        }
      }, 1500);
    }

    function chartLoader() {
            vm.chartLoading = true;
            vm.unitPerformanceResultAvailable = false;
            vm.noDataMessage = '';
    }
  }
]);