'use strict';

var screenMetricsLastNccModule = angular.module('screenMetricsLastNccModule', []);


screenMetricsLastNccModule.directive('screenMetricsLastNcc', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-metrics-last-ncc/screen-metrics-last-ncc.html',
    scope: {

    },
    controller: screenMetricsController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenMetricsController = ['$scope', 'metricProperty', 'fieldPeerGroupService', 'fieldBenchmarkService', 'wizardFooterService',
                     function ($scope, metricProperty, peerGroupService, benchmarkService, wizardFooterService){

  wizardFooterService.nextShow = false;

  var screenVm = this;
 
  // Logic to show or hide Next button part 1
  screenVm.metricProperty = metricProperty;
  $scope.$watch('screenVm.metricProperty', function(newValue){
    console.log('screenVm.metricProperty changed');
    showHideNextButton();
  }, true);


  // Logic to show or hide Next button part 3
  function showHideNextButton(){
    
    console.log('showHideNextButton() ran');

    if( metricProperty.metric){

      wizardFooterService.nextShow = true;
    }else{
      wizardFooterService.nextShow = false;
    }
  }

}];