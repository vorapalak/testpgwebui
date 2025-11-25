'use strict';

fieldCmsViewModule.factory('fieldCmsViewService', [function(){

  var cmsViewService = {};

  cmsViewService.reset = function(){
    cmsViewService.skipLogicSelected = null;
  }
  
  return cmsViewService;

}]);