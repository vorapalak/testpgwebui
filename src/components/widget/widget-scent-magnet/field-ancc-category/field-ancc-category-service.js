'use strict';

angular.module('fieldAnccCategoryModule').factory('anccCategoryService', [function(){

  var anccCategoryService = {};

  anccCategoryService.resetSelection = function(){
    anccCategoryService.anccCategoryList = null;
    anccCategoryService.anccCategorySelected = null;    
  }

  return anccCategoryService;

}]);