'use strict';

/*

  Wizard Scorecard Title Model

*/

wizardScorecardTitleModule.factory('wizardScorecardTitleService', [function(){
  var wizardService = {};

  wizardService.order = [
    'screen-name',
    'screen-survey-items-single',
    'screens-date-calendar',
    //'screen-filters', // HIDDEN FOR NCC
    //'screen-breakouts',
    'screen-metrics-scorecard-title', 
    //'screen-metrics-last-ncc', // ADDED FOR NCC
    //'screen-adjustments-last', // HIDDEN FOR NCC
    //'screen-visualizations',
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