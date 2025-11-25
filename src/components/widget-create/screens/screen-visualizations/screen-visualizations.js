'use strict';

var screenVisualizationsModule = angular.module('screenVisualizationsModule', []);


screenVisualizationsModule.directive('screenVisualizations', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-visualizations/screen-visualizations.html',
    scope: {

    },
    controller: screenVisualizationsController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenVisualizationsController = ['wizardSurveyItemTrendService','$scope', function (wizardService, $scope){

  var screenVm = this;
  
}];