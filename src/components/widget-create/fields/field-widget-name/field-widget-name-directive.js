'use strict';

fieldWidgetNameModule.directive('fieldWidgetName', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-widget-name/field-widget-name.html',
    scope: {

    },
    controller: FieldWidgetNameController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldWidgetNameController = ['fieldWidgetNameService', '$scope', 'wizardContainerService', 'boardService', '$state', function(widgetNameService, $scope, wizardContainerService, boardService, $state){

  var boardId = parseInt($state.params.boardId);
  var currentWidgetNames = boardService.getWidgetNameListLowercaseInBoard(boardId);
  var namePrefix = wizardContainerService.activeWizard.current.defaultName;

  var fieldVm = this;

  fieldVm.errorMessage = {};
  
  setWidgetName();
  function setWidgetName(){
    if(widgetNameService.widgetNameSelected === null){
      fieldVm.widgetNameSelected = setDefaultWidgetName();
    }else{
      fieldVm.widgetNameSelected = widgetNameService.widgetNameSelected;
    }
  }


  // widgetname changed
  fieldVm.widgetNameChanged = function(widgetNameTyped){

    var duplicate = checkNameDuplicate(widgetNameTyped, currentWidgetNames);
    if(duplicate){
      // show error message
      fieldVm.errorMessage.duplicateName = true;
      
      // save blank name in service
      saveWidgetName();
    }else{
      // hide error message
      fieldVm.errorMessage.duplicateName = false;
      
      // save name in service
      saveWidgetName(fieldVm.widgetNameSelected);
    }
  };


  // set default widgetname
  function setDefaultWidgetName(){
    var count = 0;
    var name = namePrefix;
    var duplicate = checkNameDuplicate(name, currentWidgetNames);


    // keep incrementing until its duplicate
    while(duplicate){

      count++;
      name = namePrefix + ' ' + count;
      duplicate = checkNameDuplicate(name, currentWidgetNames);

    }
    saveWidgetName(name)
    return name;
  }


  // saving widgetname in service
  function saveWidgetName(widgetName){
    widgetNameService.widgetNameSelected = widgetName;
  }


  // check Widget name duplicates
  function checkNameDuplicate(widgetName, widgetNameList){
    var duplicate = true;
    // if widgetName is already in the array return index
    if(widgetNameList.indexOf(widgetName.toLowerCase()) === -1){
      
      duplicate = false;
    
    }else{
    
      duplicate = true;

    }

    return duplicate;
  }



}];