'use strict';

widgetChartModule.directive('widgetChart', [function() {
    return {
        restrict: 'A',
        templateUrl: './components/widget/widget-chart/widget-chart.html',
        scope: {
            'property': '=',
            'widgetId': '@',
            'widgetTypeId': '@',
            'chartTypeId': '@'
        },
        controller: ChartController,
        controllerAs: 'vm',
        bindToController: true, // this will enable controllerAs syntax for IsolateScope
        link: function(scope, elem, attrs) {
             var widgetId = attrs.widgetId;
            angular.element(document.getElementById('chart')).attr('id', 'chart' + widgetId);
        }
    }
}]);

var ChartController = ['$scope', function($scope) {
    console.log("loading chart");
    var vm = this;
    console.log(vm.widgetId)

    vm.chartId= 'chart'+vm.widgetId;

    vm.chartTypes = [
    {"id": "line", "title": "Line"},
    {"id": "spline", "title": "Smooth line"},
    {"id": "area", "title": "Area"},
    {"id": "areaspline", "title": "Smooth area"},
    {"id": "column", "title": "Column"},
    {"id": "bar", "title": "Bar"},
    {"id": "pie", "title": "Pie"},
    {"id": "scatter", "title": "Scatter"}
  ];

  vm.dashStyles = [
    {"id": "Solid", "title": "Solid"},
    {"id": "ShortDash", "title": "ShortDash"},
    {"id": "ShortDot", "title": "ShortDot"},
    {"id": "ShortDashDot", "title": "ShortDashDot"},
    {"id": "ShortDashDotDot", "title": "ShortDashDotDot"},
    {"id": "Dot", "title": "Dot"},
    {"id": "Dash", "title": "Dash"},
    {"id": "LongDash", "title": "LongDash"},
    {"id": "DashDot", "title": "DashDot"},
    {"id": "LongDashDot", "title": "LongDashDot"},
    {"id": "LongDashDotDot", "title": "LongDashDotDot"}
  ];

  vm.chartSeries = [
    {"name": "Some data", "data": [1, 2, 4, 7, 3]},
    {"name": "Some data 3", "data": [3, 1, null, 5, 2], connectNulls: true},
    {"name": "Some data 2", "data": [5, 2, 2, 3, 5], type: "column"},
    {"name": "My Super Column", "data": [1, 1, 2, 3, 2], type: "column"}
  ];

  vm.chartStack = [
    {"id": '', "title": "No"},
    {"id": "normal", "title": "Normal"},
    {"id": "percent", "title": "Percent"}
  ];

  vm.addPoints = function () {
    var seriesArray = vm.chartConfig.series;
    var rndIdx = Math.floor(Math.random() * seriesArray.length);
    seriesArray[rndIdx].data = seriesArray[rndIdx].data.concat([1, 10, 20])
  };

  vm.addSeries = function () {
    var rnd = []
    for (var i = 0; i < 10; i++) {
      rnd.push(Math.floor(Math.random() * 20) + 1)
    }
    vm.chartConfig.series.push({
      data: rnd
    })
  }

  vm.removeRandomSeries = function () {
    var seriesArray = vm.chartConfig.series;
    var rndIdx = Math.floor(Math.random() * seriesArray.length);
    seriesArray.splice(rndIdx, 1)
  }

  vm.removeSeries = function (id) {
    var seriesArray = vm.chartConfig.series;
    seriesArray.splice(id, 1)
  }

  vm.toggleHighCharts = function () {
    this.chartConfig.useHighStocks = !this.chartConfig.useHighStocks
  }

  vm.replaceAllSeries = function () {
    var data = [
      { name: "first", data: [10] },
      { name: "second", data: [3] },
      { name: "third", data: [13] }
    ];
    vm.chartConfig.series = data;
  };

  vm.chartConfig = {
    options: {
      chart: {
        type: 'areaspline',
        height: 165
      },
      plotOptions: {
        series: {
          stacking: ''
        }
      }
    },
    series: vm.chartSeries,
    title: {
      text: 'Hello'
    },
    credits: {
      enabled: true
    },
    loading: false,
    size: {}
  }

  vm.reflow = function () {
    $scope.$broadcast('highchartsng.reflow');
  };

}];