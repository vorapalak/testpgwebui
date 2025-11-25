'use strict';

angular.module('fieldCategorySurveyItemModule').factory('categorySurveyItemService', [function(){

  var categorySurveyItemService = {};  
 
  categorySurveyItemService.resetSelection = function(){
    categorySurveyItemService.categoryList = null;
    categorySurveyItemService.categorySelected = null;    
    categorySurveyItemService.categoryChanged = false;
  }

  return categorySurveyItemService;

}]);