'use strict';

var screenSurveyItemsSingleModule = angular.module('screenSurveyItemsSingleModule', [
  'ivh.treeview'
  ]);


screenSurveyItemsSingleModule.directive('screenSurveyItemsSingle', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-survey-items-single/screen-survey-items-single.html',
    scope: {

    },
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