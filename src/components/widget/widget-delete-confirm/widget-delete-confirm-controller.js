'use strict';

widgetDeleteConfirmModule.controller('WidgetDeleteConfirmController',
            ['$uibModalInstance', 'widgetName',
    function($uibModalInstance, widgetName){

  var vm = this;
  
  vm.widgetName = widgetName;

  vm.deleteCta = function(){
    console.log('deleteCta');
    $uibModalInstance.close();
  }

  vm.dismissCta = function(){
    console.log('dismissCta');
    $uibModalInstance.dismiss();
  }

}]);