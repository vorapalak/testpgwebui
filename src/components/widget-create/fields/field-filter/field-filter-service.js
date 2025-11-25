'use strict';

fieldFilterModule.factory('fieldFilterService', [function(){

  var filterService = {};

  filterService.reset = function(){
    filterService.filterList = null;
  }

  filterService.getSelectedfilters = function(){
    console.log('getSelectedfilters', filterService.filterList);

    if(filterService.filterList === null){
      return null
    }else{
      return getOnlySelectedItems(filterService.filterList);
    }
  }

  return filterService;


  function getOnlySelectedItems(filterListInput){
    var selectedFilter = [];

    filterListInput.forEach(function(item){
      
      var childItemListSelected = [];

      if(typeof item.values !== 'undefined'){
        item.values.forEach(function(childItem){
          if(childItem.selected === true){
            childItemListSelected.push(childItem);
          }
        });
      }

      // push the item only if its childItemsListSelected has any values
      if(childItemListSelected.length > 0){
        var newItem = angular.copy(item)

        newItem.values = childItemListSelected;
        selectedFilter.push(newItem);
      }
    });

    return selectedFilter;
  }

}]);