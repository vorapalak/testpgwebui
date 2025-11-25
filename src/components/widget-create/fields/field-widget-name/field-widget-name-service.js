'use strict';

fieldWidgetNameModule.factory('fieldWidgetNameService', [function(){

  var widgetNameService = {};

  // widgetName selected
  widgetNameService.widgetNameSelected;


  widgetNameService.reset = function(){
    widgetNameService.widgetNameSelected = null;
  }

  
  return widgetNameService;

}]);