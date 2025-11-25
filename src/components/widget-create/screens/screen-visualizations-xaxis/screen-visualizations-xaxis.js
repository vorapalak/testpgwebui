'use strict';

var screenVisualizationsXaxisModule = angular.module('screenVisualizationsXaxisModule', []);


screenVisualizationsXaxisModule.directive('screenVisualizationsXaxis', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-visualizations-xaxis/screen-visualizations-xaxis.html',
    scope: {

    },
    controller: screenVisualizationsXaxisController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenVisualizationsXaxisController = ['$scope', function ($scope){

  var screenVm = this;

}];