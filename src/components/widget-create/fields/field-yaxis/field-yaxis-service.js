'use strict';

fieldYaxisModule.factory('fieldYaxisService', [function(){

  var yaxisService = {};

  yaxisService.reset = function(){
    yaxisService.yaxisSetting = null;
    yaxisService.fixedYmin = 0;
    yaxisService.fixedYmax = 0;
  }

  
  return yaxisService;

}]);