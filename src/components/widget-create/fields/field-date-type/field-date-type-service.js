'use strict';

fieldDateTypeModule.factory('fieldDateTypeService', [function(){

  var dateTypeService = {};

  dateTypeService.reset = function(){
    dateTypeService.dateTypeList = null;
    dateTypeService.dateTypeSelected = null;
  }

  return dateTypeService;

}]);