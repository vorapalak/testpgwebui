'use strict';

fieldAdjustmentModule.factory('fieldAdjustmentService', [function(){

  var adjustmentService = {};

  adjustmentService.reset = function(){
    adjustmentService.adjustmentSelected = null;
  }

  return adjustmentService;

}]);