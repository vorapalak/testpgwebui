'use strict';

fieldDateTypeModule.directive('fieldDateType', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-date-type/field-date-type.html',
    scope: {

    },
    controller: FieldDateTypeController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldDateTypeController = ['fieldDateTypeService', '$scope', 'serviceApi', 'serviceSiteProperty',
                      function(dateTypeService, $scope, serviceApi, serviceSiteProperty){

  var fieldVm = this;


  setDateType();
  function setDateType(){
    if(dateTypeService.dateTypeSelected === null){
      getDateType();
    }else{
      fieldVm.dateTypeList = dateTypeService.dateTypeList;
      fieldVm.dateTypeSelected = dateTypeService.dateTypeSelected;
    }  
  }


  // Get date type
  function getDateType(){
    serviceApi.get({
      serviceId: serviceSiteProperty.serviceSelected.serviceId,
      actionName: 'DateTypes'
    })
      // success
      .$promise.then(function(data){
        console.log('getDateType success', data);

        dateTypeService.dateTypeList = data.response.dateType;
        fieldVm.dateTypeList = dateTypeService.dateTypeList;

        // select first option as selected
        fieldVm.dateTypeSelected = fieldVm.dateTypeList[0];
        
        // and save the dateType to model/service
        fieldVm.saveDateType();

      // fail
      }, function(){
        console.log('getDateType fail', error);
        gmService.addMessage("An error occured while retrieving date types. Please try again.", 'error');
      });

  }


  fieldVm.saveDateType = function(){
    console.log('save dateType');
    dateTypeService.dateTypeList = fieldVm.dateTypeList;
    dateTypeService.dateTypeSelected = fieldVm.dateTypeSelected;
  }

}];