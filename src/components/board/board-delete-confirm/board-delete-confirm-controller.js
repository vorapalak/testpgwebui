'use strict';

boardDeleteConfirmModule.controller('BoardDeleteConfirmController',
            ['$uibModalInstance', 'boardName',
    function($uibModalInstance, boardName){

  var vm = this;
  
  vm.boardName = boardName;

  vm.deleteCta = function(){
    console.log('deleteCta');
    $uibModalInstance.close();
  }

  vm.dismissCta = function(){
    console.log('dismissCta');
    $uibModalInstance.dismiss();
  }

}]);