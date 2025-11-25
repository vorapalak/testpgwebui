'use strict';

var screenNameModule = angular.module('screenNameModule', []);


screenNameModule.directive('screenName', [function (){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-name/screen-name.html',
    scope: {

    },
    controller: screenNameController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenNameController = ['wizardSurveyItemTrendService', 'wizardFooterService', 'serviceSiteProperty', 'fieldWidgetNameService', '$scope',
                  function (wizardService, wizardFooterService, serviceSiteProperty, widgetNameService, $scope){

  wizardFooterService.nextShow = false;

  var screenVm = this;


  // Logic to show or hide Next button part 1
  screenVm.serviceSiteProperty = serviceSiteProperty;
  $scope.$watch('screenVm.serviceSiteProperty', function(newValue){
    showHideNextButton();
  }, true);

  // Logic to show or hide Next button part 2
  screenVm.widgetNameService = widgetNameService;
  $scope.$watch('screenVm.widgetNameService', function(newValue){
    showHideNextButton();
  }, true);

  // Logic to show or hide Next button part 3
  function showHideNextButton(){
    // a service is selected              && a valid widget name is there         && at least a site is selected
    if(serviceSiteProperty.serviceSelected && widgetNameService.widgetNameSelected && serviceSiteProperty.getSelectedSites().length){
      wizardFooterService.nextShow = true;
    }else{
      wizardFooterService.nextShow = false;
    }
  }


}];
