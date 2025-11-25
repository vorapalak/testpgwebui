'use strict';

var screenSurveyItemsModule = angular.module('screenSurveyItemsModule', [
  'ivh.treeview'
  ]);


screenSurveyItemsModule.directive('screenSurveyItems', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-survey-items/screen-survey-items.html',
    scope: {},
    controller: screenSurveyItemsController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenSurveyItemsController = ['surveyItemProperty', '$scope', 'wizardFooterService',
                         function (surveyItemProperty, $scope, wizardFooterService){

  wizardFooterService.nextShow = false;

  var screenVm = this;

  // Logic to show or hide Next button part 1
  screenVm.surveyItemProperty = surveyItemProperty;
  $scope.$watch('screenVm.surveyItemProperty', function(newValue){
    console.log('screenVm.surveyItemProperty changed');
    showHideNextButton();
  }, true);


  // Logic to show or hide Next button part 3
  function showHideNextButton(){
 
    if(surveyItemProperty.allPgDeSelected && surveyItemProperty.allCahpsDeSelected){
      wizardFooterService.nextShow = false;
    }else{
      wizardFooterService.nextShow = true;
    }
  }

  
}];