'use strict';

wizardSurveyItemComparisonModule.directive('wizardSurveyItemComparison', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-survey-item-comparison/wizard-survey-item-comparison.html',
    scope: {

    },
    controller: wizardSurveyItemComparisonController,
    controllerAs: 'wizardVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var wizardSurveyItemComparisonController = ['wizardSurveyItemComparisonService', '$scope', 'wizardContainerService', function(wizardService, $scope, wizardContainerService){

  var wizardVm = this;

  // When this wizard controller starts
  // Reset first screen to be the first screen
  wizardService.setActiveScreen(0);

  // Which screen is active
  wizardVm.activeScreen = wizardService.activeScreen;

  // Which Screen To Show in the wizard
  wizardVm.wizardService = wizardService;
  $scope.$watch('wizardVm.wizardService', function(){
    wizardVm.activeScreen = wizardService.activeScreen;
  }, true);


}];