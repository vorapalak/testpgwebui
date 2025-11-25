'use strict';

var screenBreakoutsModule = angular.module('screenBreakoutsModule', []);


screenBreakoutsModule.directive('screenBreakouts', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-breakouts/screen-breakouts.html',
    scope: {

    },
    controller: screenBreakoutsController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenBreakoutsController = ['$scope', 'fieldBreakoutService', 'wizardFooterService',
                       function ($scope, breakoutService, wizardFooterService){

  wizardFooterService.nextShow = false;

  var screenVm = this;

  // Logic to show or hide Next button part 1
  screenVm.breakoutService = breakoutService;
  $scope.$watch('screenVm.breakoutService', function(newValue){
    console.log('screenVm.breakoutService changed');
    showHideNextButton();
  }, true);


  // Logic to show or hide Next button part 3
  function showHideNextButton(){
    
    console.log('showHideNextButton() ran', breakoutService.breakoutSelected);

    if(breakoutService.breakoutSelected){
      wizardFooterService.nextShow = true;
    }else{
      wizardFooterService.nextShow = false;
    }
  }
  
}];