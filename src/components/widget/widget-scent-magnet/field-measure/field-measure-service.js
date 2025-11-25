'use strict';

angular.module('fieldMeasureModule').factory('measureService', [function(){

  var measureService = {};

  measureService.resetSelection = function(){
    measureService.measureList = null;
    measureService.measureSelected = null;
  }

  return measureService;
}]);