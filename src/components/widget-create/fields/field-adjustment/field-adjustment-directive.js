'use strict';

fieldAdjustmentModule.directive('fieldAdjustment', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-adjustment/field-adjustment.html',
    scope: {

    },
    controller: FieldAdjustmentController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldAdjustmentController = ['fieldAdjustmentService', '$scope',
                       function (adjustmentService, $scope){

  var fieldVm = this;
  
  fieldVm.saveAdjustment = function(){
    adjustmentService.adjustmentSelected = fieldVm.adjustmentSelected;
  }

  setAdjustment()
  function setAdjustment(){
    if(adjustmentService.adjustmentSelected === null){
      fieldVm.adjustmentSelected = 'unadjusted';
      fieldVm.saveAdjustment();
    }else{
      fieldVm.adjustmentSelected = adjustmentService.adjustmentSelected;
    }
  }

}];