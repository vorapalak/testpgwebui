'use strict';

var screenTypeModule = angular.module('screenTypeModule', []);

screenTypeModule.directive('screenType', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-type/screen-type.html',
    scope: {

    },
    controller: screenTypeController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var screenTypeController = ['wizardContainerService', 'widgetTypeService', 'apiFactory', 'widgetTypeApi', function (wizardContainerService, widgetTypeService, apiFactory, widgetTypeApi){

  var screenVm = this;

  // Get Widget Types
  getWidgetTypes();

  function getWidgetTypes(){
    widgetTypeApi.get({

    })
      // success
      .$promise.then(function(data){

        widgetTypeService.widgetTypeList = data.response.widgetTypes;
        screenVm.widgetTypeList = widgetTypeService.widgetTypeList;

      // fail
      }, function(){
        console.log('getWidgetTypes fail');
      });
  }

  // CTA to launch wizard
  screenVm.openWizardCta = function(whichWizard){
    console.log('wizard launch clicked', whichWizard);

    wizardContainerService.activeWizard.current = whichWizard;

  }

}];