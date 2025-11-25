'use strict';

/*

  Wizard Summary Data Table Model

*/

wizardSummaryDataTableModule.factory('wizardSummaryDataTableService', [function(){
  var wizardService = {};

  wizardService.order = [
    'screen-name',
    'screen-survey-items',
    'screens-date-calendar',
    // 'screen-filters', // HIDDEN FOR NCC
    // 'screen-breakouts', // HIDDEN FOR NCC
    'screen-metrics-scorecard-title', 
    //'screen-metrics-last-ncc', // ADDED FOR NCC
    // 'screen-adjustments', // HIDDEN FOR NCC
    // 'screen-visualizations',
  ];

  var activeId = 0;

  wizardService.next = function(){
    activeId++;
    wizardService.setActiveScreen(activeId);
  }

  wizardService.previous = function(){
    activeId--;
    wizardService.setActiveScreen(activeId);
  }

  wizardService.resetScreen = function(){
    activeId = 0;
    wizardService.setActiveScreen(activeId);
  }

  wizardService.setActiveScreen = function(screenIdInput){
    activeId = screenIdInput;
    wizardService.activeScreen = wizardService.order[screenIdInput];
  }

  wizardService.setActiveScreen(activeId);

  return wizardService;
}]);