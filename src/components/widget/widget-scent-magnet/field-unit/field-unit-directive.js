'use strict'

angular.module('fieldUnitModule').directive('fieldUnit', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-unit/field-unit.html',
    scope: {
      'npsWidgetId': '@',
      'selected': '='
    },
    controller: 'fieldUnitController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('fieldUnitModule').controller('fieldUnitController', [
  '$rootScope',
  '$scope',
  '$sessionStorage',
  'ivhTreeviewMgr',
  'serviceSelectionService',
  'unitService',
  'breakoutService',
  function (
    $rootScope,
    $scope,
    $sessionStorage,
    ivhTreeviewMgr,
    serviceSelectionService,
    unitService,
    breakoutService
  ) {
    var fieldVm = this

    fieldVm.services = $sessionStorage.userProfile.servicesDefaults;
    fieldVm.unitService = unitService
    fieldVm.unitService.resetSelection()
    fieldVm.breakoutType = '';
    fieldVm.serviceSelectionService = serviceSelectionService;
    var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null
    if (serviceId !== null) {
      var selectedService = GetServiceFromSession(serviceId);
      getUnits(serviceId, selectedService.defaultBreakoutType);
    }

    $scope.$on('px-unit-perf-service-selection-changed', function (event, service, breakoutType) {
      fieldVm.unitService.resetSelection()
      fieldVm.breakoutType = breakoutType;
      if (service.serviceId !== null) {
        getUnits(service.serviceId, fieldVm.breakoutType)
        $rootScope.$broadcast('service-selection-changed', fieldVm.breakoutType, service);
      }
    }, true)

    function getUnits (serviceId, breakoutType) {
      var serviceSelected = GetServiceFromSession(serviceId);
      var units = [];
      units = checkAndLoadUnitsSites(serviceSelected, breakoutType);
      unitService.unitList = units;
      setDefaultUnits();
    }

    function checkAndLoadUnitsSites(serviceSelected, breakoutType) {
      var units = [];
      fieldVm.unitAlert = false;
      fieldVm.siteAlert = false;
      fieldVm.noDataAlert = false;
      if (serviceSelected != null) {
        if (breakoutType === "Unit")
          if (serviceSelected.npsUnits.length > 0) {
            units = serviceSelected.npsUnits;
          }
          else {
            fieldVm.unitAlert = true;
          }
        else if (breakoutType === "Site")
          if (serviceSelected.npsSites.length > 0) {
            units = serviceSelected.npsSites;
          }
          else {
            fieldVm.siteAlert = true;
          }
        if (serviceSelected.npsSites.length == 0 && serviceSelected.npsUnits.length == 0) {
          fieldVm.noDataAlert = true;
        }
      }
      return units;
    }

    function GetServiceFromSession(serviceId)
    {
      var selectedService = _.find($sessionStorage.userProfile.servicesDefaults, {'serviceId' : serviceId});
      return selectedService;
    }

    $rootScope.$on('breakout-type-selection-changed', function (event, breakoutType) {
      var breakoutTypeLabel = breakoutService.getBreakoutTypeLabelForId(breakoutType);
      fieldVm.breakoutType = breakoutTypeLabel;
      var serviceId = fieldVm.selected != null ? fieldVm.selected.serviceId : null;
      getUnits(serviceId, fieldVm.breakoutType)
    })

    function setDefaultUnits () {
      if (typeof unitService.unitList !== 'undefined' && unitService.unitList !== null) {
        fieldVm.units = unitService.sortByNaturally(unitService.unitList, function (unit) { return unit.name.toLowerCase() }) // sort the array naturally
        unitService.unitList = fieldVm.units
        setDefaultUnitSelection()
      }
    }

    function setDefaultUnitSelection () {
      var units = fieldVm.units
      var unitSelectedCount = 0
      var unitsSelected = []

      units.forEach(function (unit) {
        unit.selected = false
        if (unitSelectedCount < 4) {
          unit.selected = true
          unitsSelected.push(unit)
          unitSelectedCount++
          return true
        } else {
          return false
        }
      })

      if (unitsSelected.length == 4) {  // eslint-disable-line
        disableSelectionCollection(true, fieldVm.units)
      }
      saveUnits(unitsSelected);

    }

    fieldVm.checkChanged = function (node) {
      enableSelectionCollection(true, fieldVm.units)
      var units = fieldVm.units
      var unitsSelected = []

      if (units) {
        units.forEach(function (unit) {
          if (unit.selected === true) {
            unitsSelected.push(unit)
          }
        })
      }

      if (unitsSelected.length == 4) {  // eslint-disable-line
        disableSelectionCollection(true, fieldVm.units)
      }
      saveUnits(unitsSelected)
    }

    function disableSelectionCollection (disableAllStatus, collectionArray) {
      if (collectionArray.length > 0) {
        collectionArray.forEach(function (unit) {
          if (unit.selected === true) {
            unit.disabled = !disableAllStatus
          } else {
            unit.disabled = disableAllStatus
          }
        })
      }
    }

    function enableSelectionCollection (enableAllStatus, collectionArray) {
      if (collectionArray.length > 0) {
        collectionArray.forEach(function (unit) {
          unit.disabled = !enableAllStatus
        })
      }
    }

    function saveUnits (unitsSelected) {
      unitService.unitList = fieldVm.units
      unitService.unitSelected = unitsSelected
      $rootScope.$broadcast('magnet-units-selection-changed', unitService)
    }

    $scope.$on('px-unit-perf-service-selection-reset', function (event, service) {
      if (typeof service.prevUnitList !== 'undefined' &&
        service.prevUnitList !== null &&
        service.prevUnitList.length > 0) {
        resetFieldUnits(service)
      }
    }, true)

    function resetFieldUnits (service) {
      fieldVm.breakoutType = service.prevBreakoutTypeSelected
      fieldVm.noDataAlert = false;
      fieldVm.unitAlert = false;
      fieldVm.siteAlert = false;      
      fieldVm.units = service.prevUnitList
      fieldVm.unitSelected = service.prevUnitSelected
      fieldVm.deSelectAllCta(fieldVm.unitSelected)
      enableSelectionCollection(true, fieldVm.units)
      var units = fieldVm.units
      var prevUnits = service.prevUnitSelected

      units.forEach(function(unit)
      {
        unit.selected = false;
      });

      prevUnits.forEach(function (prevUnit) {
        units.some(function (unit) {
          if (unit.id === prevUnit.id && unit.cssId === prevUnit.cssId) {
            unit.selected = true
            return true
          } else {
            return false
          }
        })
      })

      if (prevUnits.length == 4) { // eslint-disable-line
        disableSelectionCollection(true, fieldVm.units)
      }

      unitService.unitList = units
      unitService.unitSelected = prevUnits
    }

    fieldVm.deSelectAllCta = function (ivhModel) {
      ivhTreeviewMgr.deselectAll(ivhModel)
      enableSelectionCollection(true, fieldVm.units)
    }
  }
])
