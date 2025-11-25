'use strict';

chartsModule.directive('chart', [function() {
    return {
        restrict: 'A',
        templateUrl: './components/widget/chart/chart.html',
        scope: {
            'property': '=',
            'widgetId': '@',
            'widgetTypeId': '@',
            'chartTypeId': '@',
            'widgetDetail':'=',
            'widgetLayout':'='
        },
        controller: ChartController,
        controllerAs: 'vm',
        bindToController: true // this will enable controllerAs syntax for IsolateScope
    }
}]);

var ChartController = ['$scope', function($scope) {
    var vm = this;
 //  console.log('vm detail', vm.widgetDetail);

    vm.defaultChartColors = [
        '#046EB8', '#46AC1A', '#E53017', '#FF6600', '#9F4FDD', '#274057',
        '#426B5E', '#C9530A', '#43A047',
        '#97bed1', '#148266', '#941674', '#21384F', '#00c26a', '#bc1c39',
        '#FAFF81', '#5D8C47', '#066D3D', '#274057',

    ];

    //metric types 

    //TopBoxScore Top box score only
    //TopBoxRank Top box rank only 
    //TopBoxScoreAndTopBoxRank Top box score and top box rank
    //MeanScore Mean score only
    //MeanScoreRank Mean score rank only
    //MeanScoreAndMeanScoreRank Mean score and mean score rank

    // vm.defaultChartColors = ['#046EB8'];

    //  var setMonochromaticColors =function (baseColor) {
    //     var colors = [],
    //         base = baseColor,
    //         i;
    //     for (i = 0; i < 10; i += 1) {
    //         // Start out with a darkened base color (negative brighten), and end
    //         // up with a much brighter color
    //         colors.push(Highcharts.Color(base).brighten((i - 1) / 25).get());
    //     }
    //     return colors;
    //   }

    // Highcharts.setOptions({
    //     colors: setMonochromaticColors('#046EB8')
    // });

    Highcharts.setOptions({
        colors: vm.defaultChartColors
    });

    vm.chartTypes = [{
        "id": "line",
        "title": "Line"
    }, {
        "id": "spline",
        "title": "Smooth line"
    }, {
        "id": "area",
        "title": "Area"
    }, {
        "id": "areaspline",
        "title": "Smooth area"
    }, {
        "id": "column",
        "title": "Column"
    }, {
        "id": "bar",
        "title": "Bar"
    }, {
        "id": "pie",
        "title": "Pie"
    }, {
        "id": "scatter",
        "title": "Scatter"
    }];

    vm.dashStyles = [{
        "id": "Solid",
        "title": "Solid"
    }, {
        "id": "ShortDash",
        "title": "ShortDash"
    }, {
        "id": "ShortDot",
        "title": "ShortDot"
    }, {
        "id": "ShortDashDot",
        "title": "ShortDashDot"
    }, {
        "id": "ShortDashDotDot",
        "title": "ShortDashDotDot"
    }, {
        "id": "Dot",
        "title": "Dot"
    }, {
        "id": "Dash",
        "title": "Dash"
    }, {
        "id": "LongDash",
        "title": "LongDash"
    }, {
        "id": "DashDot",
        "title": "DashDot"
    }, {
        "id": "LongDashDot",
        "title": "LongDashDot"
    }, {
        "id": "LongDashDotDot",
        "title": "LongDashDotDot"
    }];

    vm.chartSeries = [{
        "name": "Some data",
        "data": [1, 2, 4, 7, 3]
    }, {
        "name": "Some data 3",
        "data": [3, 1, null, 5, 2],
        connectNulls: true
    }, {
        "name": "Some data 2",
        "data": [5, 2, 2, 3, 5],
        type: "column"
    }, {
        "name": "My Super Column",
        "data": [1, 1, 2, 3, 2],
        type: "column"
    }];

    vm.chartStack = [{
        "id": '',
        "title": "No"
    }, {
        "id": "normal",
        "title": "Normal"
    }, {
        "id": "percent",
        "title": "Percent"
    }];

    vm.addPoints = function() {
        var seriesArray = $scope.chartConfig.series;
        var rndIdx = Math.floor(Math.random() * seriesArray.length);
        seriesArray[rndIdx].data = seriesArray[rndIdx].data.concat([1, 10, 20])
    };

    vm.addSeries = function() {
        var rnd = []
        for (var i = 0; i < 10; i++) {
            rnd.push(Math.floor(Math.random() * 20) + 1)
        }
        $scope.chartConfig.series.push({
            data: rnd
        })
    }

    vm.removeRandomSeries = function() {
        var seriesArray = $scope.chartConfig.series;
        var rndIdx = Math.floor(Math.random() * seriesArray.length);
        seriesArray.splice(rndIdx, 1)
    }

    vm.removeSeries = function(id) {
        var seriesArray = $scope.chartConfig.series;
        seriesArray.splice(id, 1)
    }

    vm.toggleHighCharts = function() {
        this.chartConfig.useHighStocks = !this.chartConfig.useHighStocks
    }

    vm.replaceAllSeries = function() {
        var data = [{
            name: "first",
            data: [10]
        }, {
            name: "second",
            data: [3]
        }, {
            name: "third",
            data: [13]
        }];
        $scope.chartConfig.series = data;
    };

    vm.chartConfig = {
        options: {
            chart: {
                type: 'areaspline'
            },
            plotOptions: {
                series: {
                    stacking: ''
                }
            }
        },
        series: $scope.chartSeries,
        title: {
            text: 'Hello'
        },
        credits: {
            enabled: true
        },
        loading: false,
        size: {}
    }

    vm.reflow = function() {
        $scope.$broadcast('highchartsng.reflow');
    };


}];

chartsModule.filter('percentage', ['$filter', function($filter) {
    return function(input, decimals) {
        return $filter('number')(input * 100, decimals) + '%';
    };
}]);