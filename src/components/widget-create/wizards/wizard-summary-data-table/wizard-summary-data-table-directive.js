'use strict';

wizardSummaryDataTableModule.directive('wizardSummaryDataTable', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-summary-data-table/wizard-summary-data-table.html',
    scope: {

    },
    controller: wizardSummaryDataTableController,
    controllerAs: 'wizardVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var wizardSummaryDataTableController = ['wizardSummaryDataTableService', '$scope', 'wizardContainerService', function(wizardService, $scope, wizardContainerService){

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