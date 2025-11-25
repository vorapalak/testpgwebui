'use strict'

angular.module('fieldUnitTypeUnitModule').directive('fieldUnitTypeUnit', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-unit-type-unit/field-unit-type-unit.html',
    scope: {
      'npsWidgetTypeId': '@',
      'widgetDetail': '='
    },
    controller: 'fieldUnitTypeController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('fieldUnitTypeUnitModule').controller('fieldUnitTypeController', [
  '$rootScope',
  '$scope',
  '$sessionStorage',
  'ivhTreeviewMgr',
  'unitTypeUnitService',
  function (
    $rootScope,
    $scope,
    $sessionStorage,
    ivhTreeviewMgr,
    unitTypeUnitService
  ) {
    var fieldVm = this
    var unitTypeAdultCombined ='Adult Med-Surg Combined'
    var isUnitTypeDefault = true
    fieldVm.unitTypeUnitService = unitTypeUnitService
    fieldVm.unitTypeUnitService.resetSelection()

    initUnitTypeUnits()

    function initUnitTypeUnits () {
      if (typeof fieldVm.widgetDetail.unitTypes !== 'undefined' && fieldVm.widgetDetail.unitTypes !== null && fieldVm.widgetDetail.unitTypes.length > 0) {
        fieldVm.unitTypeList = _.sortBy(fieldVm.widgetDetail.unitTypes, function (unitType) { return unitType.name.toLowerCase() }) // sorted alphabatically
        fieldVm.unitTypeList.forEach(function (unitname)
        {
        if (unitname.name === unitTypeAdultCombined && fieldVm.npsWidgetTypeId == 8) {
          fieldVm.unitTypeSelected = unitname
          isUnitTypeDefault = false
         }
        })
        if (isUnitTypeDefault) fieldVm.unitTypeSelected = fieldVm.unitTypeList[0];       
       

        if (typeof fieldVm.unitTypeSelected !== 'undefined' && fieldVm.unitTypeSelected !== null) {
          fieldVm.unitTypeSelected.unitList = unitTypeUnitService.sortByNaturally(_.filter(fieldVm.unitTypeSelected.units, function (unit) {
            if (unit.unitTypeId == fieldVm.unitTypeSelected.id) {
              var matchedunits = unit
            }
            return matchedunits
          }), function (unit) { return unit.name.toLowerCase() }) // sort the array naturally

          if (typeof fieldVm.unitTypeSelected.unitList !== 'undefined' && fieldVm.unitTypeSelected.unitList !== null && fieldVm.unitTypeSelected.unitList.length > 0)
            setDefaultUnits()
        }
      }
    }

    function setDefaultUnits () {
      var units = fieldVm.unitTypeSelected.unitList
      var unitSelectedCount = 0
      var unitSelected = []

      units.forEach(function (unit) {
        if (unitSelectedCount < 4) {
          unit.selected = true
          unitSelected.push(unit)
          unitSelectedCount++
          return true
        } else {
          return false
        }
      })

      if (unitSelected.length == 4) {
        disableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)
      }

      saveUnits(unitSelected)
    }

    fieldVm.saveUnitType = function () {
      unitTypeUnitService.unitTypeChanged = true
      fieldVm.unitTypeSelected.unitList = unitTypeUnitService.sortByNaturally(_.filter(fieldVm.unitTypeSelected.units, function (unit) {
        if (unit.unitTypeId == fieldVm.unitTypeSelected.id) {
          var matchedunits = unit
        }
        return matchedunits
      }), function (unit) { return unit.name.toLowerCase() }) // sort the array naturally

      if (typeof fieldVm.unitTypeSelected.unitList !== 'undefined' && fieldVm.unitTypeSelected.unitList !== null && fieldVm.unitTypeSelected.unitList.length > 0) {
        setDefaultUnits()
      } else {
        fieldVm.unitTypeSelected.unitSelected = null
        saveUnitTypeUnits()
      }
    }

    fieldVm.checkChanged = function (node) {
      enableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)
      var unitSelected = []
      if (fieldVm.unitTypeSelected.unitList) {
        fieldVm.unitTypeSelected.unitList.forEach(function (unit) {
          if (unit.selected === true) {
            unitSelected.push(unit)
          }
        })
      }

      if (unitSelected.length == 4) {
        disableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)
      }

      if (unitSelected.length > 0) {
        saveUnits(unitSelected)
      } else {
        fieldVm.unitTypeSelected.unitSelected = null
        saveUnitTypeUnits()
      }
    }

    function disableSelectionCollection (disableAllStatus, collectionArray) {
      if (collectionArray.length > 0) {
        collectionArray.forEach(function (unit) {
          if (unit.selected === true)
            unit.disabled = !disableAllStatus
          else
            unit.disabled = disableAllStatus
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

    function saveUnits (unitSelected) {
      fieldVm.unitTypeSelected.unitSelected = unitSelected
      saveUnitTypeUnits()
      }

    function saveUnitTypeUnits () {
      unitTypeUnitService.unitTypeList = fieldVm.unitTypeList
      unitTypeUnitService.unitTypeSelected = fieldVm.unitTypeSelected
      unitTypeUnitService.unitList = fieldVm.unitTypeSelected.unitList
      unitTypeUnitService.unitSelected = fieldVm.unitTypeSelected.unitSelected
      unitTypeUnitService.widgetTypeId = fieldVm.npsWidgetTypeId
      $rootScope.$broadcast('magnet-unit-type-units-selection-changed', unitTypeUnitService)
    }

    $scope.$on('nsat-unit-perf-scent-reset', function (event, nurseSatisfactionUnitPerfScentService) {
      var unitTypeToFind = nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected
      var unitList = nurseSatisfactionUnitPerfScentService.prevUnitList
      var unitsToMatch = nurseSatisfactionUnitPerfScentService.prevUnitSelected
      var widgetTypeId = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId
      resetFieldUnitTypeUnits(widgetTypeId, unitTypeToFind, unitList, unitsToMatch)
    }, true)

    $scope.$on('nsci-unit-perf-scent-reset', function (event, nsciUnitPerfScentService) {
      var unitTypeToFind = nsciUnitPerfScentService.prevUnitTypeSelected
      var unitList = nsciUnitPerfScentService.prevUnitList
      var unitsToMatch = nsciUnitPerfScentService.prevUnitSelected
      var widgetTypeId = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId
      resetFieldUnitTypeUnits(widgetTypeId, unitTypeToFind, unitList, unitsToMatch)
    }, true)

    function resetFieldUnitTypeUnits (widgetTypeId, unitTypeToFind, unitList, unitsToMatch) {
      if (fieldVm.npsWidgetTypeId == widgetTypeId) {
        fieldVm.unitTypeSelected = unitTypeToFind
        if (typeof unitList !== 'undefined' && unitList !== null && unitList.length > 0 && typeof unitsToMatch !== 'undefined' && unitsToMatch !== null && unitsToMatch.length > 0)
          resetFieldUnits(unitList, unitsToMatch)
      }
    }

    function resetFieldUnits (unitList, unitsToMatch) { 
      fieldVm.unitTypeSelected.unitList = unitList
      fieldVm.unitTypeSelected.unitSelected = unitsToMatch
      fieldVm.deSelectAllCta(fieldVm.unitTypeSelected.unitList)
      enableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)
      var units = fieldVm.unitTypeSelected.unitList
      var prevUnits = unitsToMatch

      prevUnits.forEach(function (prevUnit) {
        units.some(function (unit) {
          if (unit.id === prevUnit.id) {
            unit.selected = true
            return true
          } else {
            return false
          }
        })
      })

      if (prevUnits.length == 4)
        disableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)

      unitTypeUnitService.unitTypeSelected = fieldVm.unitTypeSelected
      unitTypeUnitService.unitList = fieldVm.unitTypeSelected.unitList
      unitTypeUnitService.unitSelected = fieldVm.unitTypeSelected.unitSelected
    }

    fieldVm.deSelectAllCta = function (ivhModel) {
      ivhTreeviewMgr.deselectAll(ivhModel)
      enableSelectionCollection(true, fieldVm.unitTypeSelected.unitList)
      fieldVm.checkChanged()
    }
  }
])
