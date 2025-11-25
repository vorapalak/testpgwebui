'use strict';

var screenMetricsModule = angular.module('screenMetricsModule', []);


screenMetricsModule.directive('screenMetrics', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-metrics/screen-metrics.html',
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

  screenVm.peerGroupService = peerGroupService;
  $scope.$watch('screenVm.peerGroupService', function(newValue){
    console.log('screenVm.peerGroupService changed');
    showHideNextButton();
  }, true);

  screenVm.benchmarkService = benchmarkService;
  $scope.$watch('screenVm.benchmarkService', function(newValue){
    console.log('screenVm.benchmarkService changed');
    showHideNextButton();
  }, true);


  // Logic to show or hide Next button part 3
  function showHideNextButton(){
    
    console.log('showHideNextButton() ran');

    if( metricProperty.metric && peerGroupService.peerGroupSelected && benchmarkService.benchmarkSelected ){
          wizardFooterService.nextShow = true;
    }else{
          wizardFooterService.nextShow = false;
    }
  }

}];