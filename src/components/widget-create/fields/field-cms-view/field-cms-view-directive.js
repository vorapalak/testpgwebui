'use strict';

fieldCmsViewModule.directive('fieldCmsView', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-cms-view/field-cms-view.html',
    scope: {

    },
    controller: FieldCmsViewController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldCmsViewController = ['fieldCmsViewService', '$scope',
                    function (cmsViewService, $scope){

  var fieldVm = this;
  
  fieldVm.skipLogicSelected = true;
  
  fieldVm.saveCmsSelection = function(){
    cmsViewService.skipLogicSelected = fieldVm.skipLogicSelected;
  }

  setAdjustment()
  function setAdjustment(){
    if(cmsViewService.skipLogicSelected === null){
        fieldVm.skipLogicSelected = true;
        fieldVm.saveCmsSelection();
    }else{
      fieldVm.skipLogicSelected = cmsViewService.skipLogicSelected;
    }
  }



}];