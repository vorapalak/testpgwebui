'use strict';

var screenAdjustmentsModule = angular.module('screenAdjustmentsModule', []);


screenAdjustmentsModule.directive('screenAdjustments', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-adjustments/screen-adjustments.html',
    scope: {

    },
    controller: screenAdjustmentsController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenAdjustmentsController = ['wizardSurveyItemTrendService', function (wizardService){

  var screenVm = this;

  screenVm.isCmsViewAdjusted = false;
  screenVm.isCmsViewSkipLogicApplied = false;
  
}];