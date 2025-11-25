'use strict';

var screenAdjustmentsLastModule = angular.module('screenAdjustmentsLastModule', []);


screenAdjustmentsModule.directive('screenAdjustmentsLast', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-adjustments-last/screen-adjustments-last.html',
    scope: {

    },
    controller: screenAdjustmentsLastController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenAdjustmentsLastController = [function (){

  var screenVm = this;

  screenVm.isCmsViewAdjusted = false;
  screenVm.isCmsViewSkipLogicApplied = false;
  
}];