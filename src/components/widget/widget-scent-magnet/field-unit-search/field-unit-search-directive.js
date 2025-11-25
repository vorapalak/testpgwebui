'use strict';

angular.module('fieldUnitSearchModule').directive('fieldUnitSearch', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-unit-search/field-unit-search.html',
    scope: {
      'npsWidgetTypeId': '@',
      'widgetDetail': '=',
      'npsWidgetId': '@'
    },
    controller: 'fieldUnitSearchController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('fieldUnitSearchModule').controller('fieldUnitSearchController', [
  '$rootScope',
  '$scope',
  '$sessionStorage',
  'ivhTreeviewMgr',
  'unitSearchService', 
  'nsatEngagementUnitPerfScentService',
  'nurserolesservice',                             
  function(
    $rootScope,
    $scope,
    $sessionStorage,
    ivhTreeviewMgr,
    unitSearchService,
    nsatEngagementUnitPerfScentService,
    nurserolesservice
  ) {

    const clinicalNurseAndAprnRoleId = 1;
    const clinicalNurseRoleId = 2;
    const aprnRoleId = 3;
    
    var fieldVm = this;
    fieldVm.unitSearch = '';

    fieldVm.unitSearchService = unitSearchService;
    fieldVm.unitSearchService.resetSelection();

    setDefaultUnits();

    fieldVm.searchUnit = function (unit) {
      var search = fieldVm.unitSearch.toLowerCase();
      var name = fieldVm.displayName(unit).toLowerCase();
      return name.indexOf(search) != -1;
    };

    fieldVm.displayName = function (unit) {
      return unit.name;
    };

    $scope.$on('magnet-role-selection-changed', function (event, nurserolesservice) {
      if (nurserolesservice.widgetTypeId == 12) {
        setDefaultUnits();
      }
    }); 

    function setDefaultUnits() {
      fieldVm.units = [];

      // todo: add logic for handling nursing hierarchies.
      if (typeof fieldVm.widgetDetail.nsEngUnitRoles !== 'undefined' && fieldVm.widgetDetail.nsEngUnitRoles !== null) {
        fieldVm.widgetDetail.nsEngUnitRoles.forEach(function (value) {
          if (nurserolesservice.nurseRoleSelected.roleId === clinicalNurseAndAprnRoleId) {
            if (value.roleIds.indexOf(clinicalNurseRoleId) !== -1 || value.roleIds.indexOf(aprnRoleId) !== -1) {
              fieldVm.units.push(value);
            }
          }
          else if (value.roleIds.indexOf(nurserolesservice.nurseRoleSelected.roleId) !== -1) {
            fieldVm.units.push(value);
          }

        })     

        fieldVm.units = unitSearchService.sortByNaturally(fieldVm.units, function (unit) { return unit.name.toLowerCase() }); //sort the array naturally
        unitSearchService.unitList = fieldVm.units;
        setDefaultUnitSelection();
      }
    } 

    function setDefaultUnitSelection(){
        var units = fieldVm.units;
        var unitSelectedCount = 0;
        var unitsSelected = [];

        units.forEach(function(unit) {
          unit.selected = false
          if (unitSelectedCount < 4) {
            unit.selected = true;
            unitsSelected.push(unit);
            unitSelectedCount++;
            return true;
          } else {
            return false;
          }
        });

        if (unitsSelected.length == 4) {
         disableSelectionCollection(true, fieldVm.units);
        }
        
        saveUnits(unitsSelected);
    }

    fieldVm.checkChanged = function(node) {
      enableSelectionCollection(true, fieldVm.units);
      var units = fieldVm.units;
      var unitsSelected = [];

      if (units) {
        units.forEach(function(unit) {
          if (unit.selected === true) {
            unitsSelected.push(unit);
          };
        });
      }

      if (unitsSelected.length == 4) {
         disableSelectionCollection(true, fieldVm.units);
      }
      
      saveUnits(unitsSelected);      
    }

    function disableSelectionCollection(disableAllStatus, collectionArray) {
        if (collectionArray.length > 0) {
            collectionArray.forEach(function(unit) {
                if (unit.selected === true)
                  unit.disabled = !disableAllStatus;
                else
                  unit.disabled = disableAllStatus;
            });
        }
    }

    function enableSelectionCollection(enableAllStatus, collectionArray) {
        if (collectionArray.length > 0) {
            collectionArray.forEach(function(unit) {
                unit.disabled = !enableAllStatus;
            });
        }
    }

    function saveUnits(unitsSelected) {
      unitSearchService.unitList = fieldVm.units;
      unitSearchService.unitSelected = unitsSelected;
      $rootScope.$broadcast('magnet-units-search-selection-changed', unitSearchService);
    }

    $scope.$on('nsat-engagement-unit-perf-scent-reset', function(event, args) {
      if (typeof nsatEngagementUnitPerfScentService.prevUnitSelected !== 'undefined' && nsatEngagementUnitPerfScentService.prevUnitSelected !== null && nsatEngagementUnitPerfScentService.prevUnitSelected.length > 0)
         
        setDefaultUnits();    
        resetNsatEngFieldUnits();
       
       }, true);    

    function resetNsatEngFieldUnits() {
      fieldVm.unitSelected = nsatEngagementUnitPerfScentService.prevUnitSelected;
      fieldVm.deSelectAllCta(fieldVm.units);
      enableSelectionCollection(true, fieldVm.units);
      var units = fieldVm.units;
      var prevUnits = nsatEngagementUnitPerfScentService.prevUnitSelected;

      prevUnits.forEach(function(prevUnit) {
        units.some(function(unit) {
            if (unit.unitId === prevUnit.unitId) {          
                unit.selected = true;
                return true;
            } else {
                return false;
            }
        });
      });

      if (prevUnits.length == 4)
        disableSelectionCollection(true, fieldVm.units);      

      unitSearchService.unitList = units;
      unitSearchService.unitSelected = prevUnits;
    }
   
    fieldVm.deSelectAllCta = function (ivhModel) {
      ivhTreeviewMgr.deselectAll(ivhModel)
      enableSelectionCollection(true, fieldVm.units)
      fieldVm.checkChanged()
    }
  }
]);
