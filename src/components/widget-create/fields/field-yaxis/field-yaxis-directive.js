'use strict';

fieldYaxisModule.directive('fieldYaxis', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-yaxis/field-yaxis.html',
    scope: {

    },
    controller: FieldYaxisController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldYaxisController = ['fieldYaxisService', '$scope',
                  function (yaxisService, $scope){

  var fieldVm = this;

  setYaxis();

  function setYaxis(){
    if(yaxisService.yaxisSetting === null){
    
      fieldVm.yaxisSetting = 'auto';
      fieldVm.fixedYmin = 0;
      fieldVm.fixedYmax = 0;
    
    }else{
      fieldVm.yaxisSetting  = yaxisService.yaxisSetting;
      fieldVm.fixedYmin     = yaxisService.fixedYmin;
      fieldVm.fixedYmax     = yaxisService.fixedYmax;
    }
  }


  fieldVm.yAxisSettingChanged = function(){
    yaxisService.yaxisSetting = fieldVm.yaxisSetting;
  }

  fieldVm.yMinChanged = function(){
    yaxisService.fixedYmin = fieldVm.fixedYmin;
  }

  fieldVm.yMaxChanged = function(){
    yaxisService.fixedYmax = fieldVm.fixedYmax;
  }

}];