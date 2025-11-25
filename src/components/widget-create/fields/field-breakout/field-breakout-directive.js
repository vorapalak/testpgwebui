'use strict';

fieldBreakoutModule.directive('fieldBreakout', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-breakout/field-breakout.html',
    scope: {

    },
    controller: FieldBreakoutController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldBreakoutController = ['fieldBreakoutService', '$scope', 'serviceApi', 'serviceSiteProperty',
                     function (breakoutService, $scope, serviceApi, serviceSiteProperty){

  var fieldVm = this;

  setBreakout();
  function setBreakout(){
    if(breakoutService.breakoutList === null){
      getBreakout();
    }else{
      fieldVm.breakoutList      = breakoutService.breakoutList;
      fieldVm.breakoutSelected  = breakoutService.breakoutSelected;
    }
  }


  // Get breakout
  function getBreakout(){
    serviceApi.get({
      'serviceId': serviceSiteProperty.serviceSelected.serviceId,
      'actionName': 'breakout'
    })
    // apiFactory.getBreakout()
      .$promise.then(function(data){
        console.log('getBreakout success', data);

        fieldVm.breakoutList = data.response.breakoutItems;
     
      }, function(){
        console.log('getBreakout fail');
      });
  }


  fieldVm.saveBreakout = function(){
    console.log('save saveBreakout');
    breakoutService.breakoutList = fieldVm.breakoutList;
    breakoutService.breakoutSelected = fieldVm.breakoutSelected;
  }

}];