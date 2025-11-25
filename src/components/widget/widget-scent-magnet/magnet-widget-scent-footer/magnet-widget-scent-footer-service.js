'use strict';

angular.module('magnetSoiFooterModule.service', []).factory('magnetSoiFooterService', [function() {

  var magnetSoiFooterService = {}; 

  magnetSoiFooterService.resetSelection = function(){  	
  	magnetSoiFooterService.submit = true;
  	magnetSoiFooterService.cancel = true;  	
  }

  return magnetSoiFooterService;
}]);
