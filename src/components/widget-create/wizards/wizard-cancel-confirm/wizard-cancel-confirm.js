'use strict';

var wizardCancelConfirmModule = angular.module('wizardCancelConfirmModule', []);

wizardCancelConfirmModule.controller('WizardCancelConfirmController',
    [
              '$uibModalInstance',
    function(
              $uibModalInstance
            )
  {

    var wccVm = this;
  
    wccVm.cancelCta = function(){
      $uibModalInstance.close();
    }

    wccVm.dismissCta = function(){
      $uibModalInstance.dismiss();
    }

  }
]);