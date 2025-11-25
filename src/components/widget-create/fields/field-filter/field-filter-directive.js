'use strict';

fieldFilterModule.directive('fieldFilter', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-filter/field-filter.html',
    scope: {

    },
    controller: FieldFilterController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldFilterController = ['fieldFilterService', '$scope', 'filterApi', 'ivhTreeviewMgr', 'serviceSiteProperty', 'globalMessagesService',
                   function (filterService, $scope, filterApi, ivhTreeviewMgr, serviceSiteProperty, gmService){

  var fieldVm = this;

  setFilter();
  function setFilter(){
    if(filterService.filterList === null){
      getFilters();
    }else{
      fieldVm.filterList = filterService.filterList;
    }
  }


  // Get filter
  function getFilters(){
    filterApi.getFilters({
      serviceId: serviceSiteProperty.serviceSelected.serviceId
    })
      .$promise.then(function(data){
        console.log('getFilters success', data);

        fieldVm.filterList = data.response.filters;
        filterService.filterList = fieldVm.filterList;
     
      }, function(){
        console.log('getFilters fail');
      });
  }


  // Get filter value
  function getFilterValues(filterSelectedId){
    console.log(filterSelectedId, 'filterSelectedId-----------');
    
    filterApi.getFilterValues({
      serviceId: serviceSiteProperty.serviceSelected.serviceId,
      filterId: filterSelectedId
    })
      .$promise.then(function(data){

        // no filter values founds
        if(data.response.filterValues.length === 0){
          gmService.addMessage("There are no values for the selected filter. Please select a different filter.", 'error');
        

        // filter values found
        }else{
          // add filter values under filters
          fieldVm.filterSelected.values = data.response.filterValues;

          // save the filter values associated with that filter in model
          filterService.filterList = fieldVm.filterList;
        }

     
      }, function(){
        gmService.addMessage("An error occured while retrieving filter values. Please try again.", 'error');
      });
  }


  fieldVm.updateFilterValue = function(){
    
    // get values if not already there
    // for that filter
    if(typeof fieldVm.filterSelected.values === 'undefined'){
      // get filter values for the selected filter
      getFilterValues(fieldVm.filterSelected.id);
    }
  }


  fieldVm.selectAllCta = function(){
    ivhTreeviewMgr.selectAll(fieldVm.filterSelected.values);
  }


  fieldVm.deSelectAllCta = function(){
    ivhTreeviewMgr.deselectAll(fieldVm.filterSelected.values);  
  }


}];