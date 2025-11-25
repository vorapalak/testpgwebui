'use strict';

var screenFiltersModule = angular.module('screenFiltersModule', []);


screenFiltersModule.directive('screenFilters', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/screens/screen-filters/screen-filters.html',
    scope: {

    },
    controller: screenFiltersController,
    controllerAs: 'screenVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);


var screenFiltersController =  ['$scope', 'fieldFilterService', 'wizardFooterService',
                      function ($scope, filterService, wizardFooterService){

  wizardFooterService.nextShow = false;

  var screenVm = this;

  // Logic to show or hide Next button part 1
  screenVm.filterService = filterService;
  $scope.$watch('screenVm.filterService', function(newValue){
    console.log('screenVm.filterService changed');
    showHideNextButton();
  }, true);


  // Logic to show or hide Next button part 3
  function showHideNextButton(){

    var selectedFilters = filterService.getSelectedfilters();
    
    console.log('showHideNextButton() ran', selectedFilters);

    if(selectedFilters && selectedFilters.length){

      wizardFooterService.nextShow = true;

    }else{

      wizardFooterService.nextShow = false;

    }
  }

}];