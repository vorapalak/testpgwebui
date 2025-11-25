'use strict';

wizardSurveyItemTrendModule.directive('wizardSurveyItemTrend', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-survey-item-trend/wizard-survey-item-trend.html',
    scope: {

    },
    controller: wizardSurveyItemTrendController,
    controllerAs: 'wizardVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var wizardSurveyItemTrendController = ['wizardSurveyItemTrendService', '$scope', 'wizardContainerService', function(wizardService, $scope, wizardContainerService){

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