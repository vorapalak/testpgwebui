'use strict';

widgetCustomLegendModule.directive('widgetCustomLegend', [function() {
    return {
        restrict: 'A',
        templateUrl: './components/widget/widget-custom-legend/widget-custom-legend.html',
        scope: {
            'property': '=',
            'widgetId': '@',
            'widgetTypeId': '@',
            'chartTypeId': '@',
            'widgetDetail': '='
        },
        controller: CustomLegendController,
        controllerAs: 'vm',
        bindToController: true, // this will enable controllerAs syntax for IsolateScope
        link: function(scope, elem, attrs) {
  

        }
    }
}]);

var CustomLegendController = ['$scope', function($scope) {

    var vm = this;
   
  
}];