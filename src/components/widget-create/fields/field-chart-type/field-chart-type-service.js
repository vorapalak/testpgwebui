'use strict';

fieldChartTypeModule.factory('fieldChartTypeService', [function(){

  var chartTypeService = {};

  chartTypeService.reset = function(){
    chartTypeService.chartTypeList = null;
    chartTypeService.chartTypeSelected = null;
  }

  return chartTypeService

}]);