'use strict';

fieldXaxisModule.directive('fieldXaxis', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-xaxis/field-xaxis.html',
    scope: {

    },
    controller: FieldXaxisController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldXaxisController = ['fieldXaxisService', '$scope', 'filterApi', 'fieldFilterService', 'serviceSiteProperty', 'globalMessagesService',
                  function (xaxisService, $scope, filterApi, filterService, serviceSiteProperty, gmService){

  var fieldVm = this;

  setXaxis();

  function setXaxis(){
    var freshXaxisList = generateXaxisList();

    // first time load of screen
    if(xaxisService.xaxisSelected === null){
      fieldVm.xaxisList = freshXaxisList;

      // HIDDEN FOR NCC
      // DEFAULT IS NOT REQUIRED POST NCC
      selectDefaultXaxis();
    
    // second time load
    }else{

      // if list not changed
      // get list from model
      if(angular.equals(xaxisService.xaxisList, freshXaxisList)){

        console.log('is equal');
        fieldVm.xaxisList = xaxisService.xaxisList;
        fieldVm.xaxisSelected = xaxisService.xaxisSelected;
      
      // reset list and selection
      }else{
        console.log('is not equal');
        fieldVm.xaxisList = freshXaxisList;
      }

    }
  }



  // GenerateXaxisList
  function generateXaxisList(){
    console.log('serviceSiteProperty.serviceSelected.sites', serviceSiteProperty.serviceSelected.sites);

    var list = [
      {
        'xaxisTypeId': 1,
        'name': 'Site',
        'values': serviceSiteProperty.serviceSelected.sites
      },
      {
        'xaxisTypeId': 2,
        'name': 'Peer Group'
      },
      
      // ADDED FOR NCC
      {
        'xaxisTypeId': 3,
        'name': 'Unit',
        'default': true
      }
    ];


    // add filterList to list
    var filterList = angular.copy(filterService.filterList);

    if(filterList){
      // Add type id to filters
      filterList.forEach(function(item){
        item.xaxisTypeId = 3
      });

      list = list.concat(filterList);      
    }


    return list;
  }


  
  fieldVm.xAxisSettingChanged = function(){
    var filterListSelected  = angular.copy( filterService.getSelectedfilters() );
    filterListSelected      = _.findWhere(filterListSelected, {id: fieldVm.xaxisSelected.id});

    // console.log('filterListSelected.id === fieldVm.xaxisSelected', filterListSelected, fieldVm.xaxisSelected);
    // console.log( '_.findWhere(filterListSelected, {id: fieldVm.xaxisSelected.id}', _.findWhere(filterListSelected, {id: fieldVm.xaxisSelected.id}) );

    // if filter is selected
    if(fieldVm.xaxisSelected.xaxisTypeId == 3){


      // And filter values was selected by user in filter screen
      if( filterListSelected ){

        fieldVm.xaxisSelected.values = filterListSelected.values;
        saveXaxisSetting();
        validateXbreakout();

      // no filter values were selected
      }else{

        getFilterValues(fieldVm.xaxisSelected.id);

      }

    }else{

      saveXaxisSetting();
      validateXbreakout();

    }
  };


  // Count breakout validation
  function validateXbreakout(){
    var xBreakoutCount;

    console.log('xaxisService.xaxisSelected', xaxisService.xaxisSelected);

        // if filter is selected                        // if sites is selected
    if( xaxisService.xaxisSelected.xaxisTypeId === 3 || xaxisService.xaxisSelected.xaxisTypeId === 1 ){
      
      xBreakoutCount = xaxisService.xaxisSelected.values.length;
      showValidationMessage(xBreakoutCount);
    
    }
  }



  function showValidationMessage(xBreakoutCount){
    if(xBreakoutCount >= 5){
      gmService.addMessage("You've broken out by "+ xBreakoutCount +" values. Press Ganey recommends using up to five breakout values to ensure your graph is readable.", 'warning');
    }else{
      gmService.addMessage("You've broken out by "+ xBreakoutCount +" values. Press Ganey recommends using up to five breakout values to ensure your graph is readable.", 'info');
    } 
  }


  // ADDED FOR NCC
  // DEFAULT IS NOT REQUIRED POST NCC
  function selectDefaultXaxis(){
    fieldVm.xaxisSelected = _.findWhere(fieldVm.xaxisList, {default: true});
  }


  function saveXaxisSetting(){
    xaxisService.xaxisList      = fieldVm.xaxisList;
    xaxisService.xaxisSelected  = fieldVm.xaxisSelected;
  }



  // Get filter value
  function getFilterValues(filterSelectedId){
    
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
          fieldVm.xaxisSelected.values = data.response.filterValues;

          saveXaxisSetting();
          validateXbreakout();
        }

     
      }, function(){
        gmService.addMessage("An error occured while retrieving filter values. Please try again.", 'error');
      });
  }


}];