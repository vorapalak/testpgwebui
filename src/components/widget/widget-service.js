'use strict';

widgetModule.factory('widgetService',
  [
          'widgetApi',

  function(
            widgetApi
          )
  {
  
    var widgetService = {};
    
    widgetService.editScrollY = 0;

    widgetService.deleteWidgetApi = function(widgetId, boardId, successFunc, errorFunc){
      // successFunc(widgetId, boardId);

      widgetApi.delete({
        widgetId  : widgetId,
      })
        .$promise.then(function(data){
          console.log(data, 'success callback');

          if(data.response && data.response.isSuccessful === true){
            successFunc(widgetId, boardId);
          }else{
            errorFunc(data);
          }
        
        }, function(error){
          gmService.addMessage("An error occured while renaming widget. Please try again.", 'error');
          errorFunc()
        });

    }

    return widgetService;
  }
]);