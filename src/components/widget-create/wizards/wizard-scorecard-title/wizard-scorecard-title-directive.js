'use strict';

wizardScorecardTitleModule.directive('wizardScorecardTitle', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-scorecard-title/wizard-scorecard-title.html',
    scope: {

    },
    controller: wizardScorecardTitleController,
    controllerAs: 'wizardVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var wizardScorecardTitleController = ['wizardScorecardTitleService', '$scope', 'wizardContainerService', function(wizardService, $scope, wizardContainerService){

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