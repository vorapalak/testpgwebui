'use strict';

widgetMetadataModule.directive('widgetMetadata', [function() {
    return {
        restrict: 'A',
        templateUrl: './components/widget/widget-metadata/widget-metadata.html',
        scope: {
            'property': '=',
            'widgetId': '@',
            'widgetTypeId': '@',
            'chartTypeId': '@',
            'widgetDetail': '='
        },
        controller: MetadataController,
        controllerAs: 'vm',
        bindToController: true, // this will enable controllerAs syntax for IsolateScope
        link: function(scope, elem, attrs) {
  

        }
    }
}]);

var MetadataController = ['$scope', function($scope) {

    var vm = this;
    
    console.log('metadata widget details', vm.widgetDetail);
   
  
}];