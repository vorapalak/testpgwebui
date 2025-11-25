'use strict';

fieldXaxisModule.factory('fieldXaxisService', [function(){

  var xaxisService = {};

  xaxisService.reset = function(){
    xaxisService.xaxisList      = null;
    xaxisService.xaxisSelected  = null;
  }

  return xaxisService;

}]);