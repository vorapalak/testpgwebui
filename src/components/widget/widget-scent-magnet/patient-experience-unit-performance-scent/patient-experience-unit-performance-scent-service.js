'use strict'

angular.module('pxUnitPerfScentModule.service', [
  'userProfileModule',
  'utilityModule.site',
  'peergroupApi',
  'utilityModule.naturalSort',
  'magnetServiceApiModule'
]).factory('pxUnitPerfScentService', [
  'userProfileService',
  'naturalSort',
  '$sessionStorage',
  function (userProfile, naturalSort, $sessionStorage) {
    var pxUnitPerfScentWidgetObjectPrepared = {
      'widgetTypeId': 0,
      'service': {},
      'benchmark': {},
      'units': [],
      'category': {},
      'surveyItem': {},
      'dateType': 0,
      'dateTypeLabel': '',
      'breakoutType': ''
    }

    return {
      resetSelection: resetSelection,
      pxUnitPerfScentWidgetObjectPrepared: pxUnitPerfScentWidgetObjectPrepared,
      getAllDefaultBreakdownTypesUnitPerf: getAllDefaultBreakdownTypesUnitPerf,
      getDefaultBreakdownTypeForServiceUnitPerf: getDefaultBreakdownTypeForServiceUnitPerf,
      getBenchmarks: getBenchmarks,
      getServices: getServices,
      getDefaultById: getDefaultById,
      getCategories: getCategories,
      getAll: getAll
    }

    function resetSelection () {
      this.pxUnitPerfScentWidgetObjectPrepared = {
        'widgetTypeId': 0,
        'service': {},
        'benchmark': {},
        'units': [],
        'category': {},
        'surveyItem': {},
        'dateType': 0,
        'dateTypeLabel': '',
        'breakoutType': ''
      }
      this.prevServiceSelected = null
      this.prevUnitSelected = null
      this.prevCategorySelected = null
      this.prevSurveyItemSelected = null
      this.prevBenchmarkSelected = null
      this.prevUnitList = null
      this.prevDateTypeSelected = null
      this.prevBreakoutTypeSelected = null
    }

    function getDefaultById (data, id) {
      return data.filter(function (item) {
        return id === item.id
      })[0]
    }

    function getAll (serviceId, npsWidgetId) {
     var bc = [
        getBenchmarks(serviceId),
        getCategories(serviceId, npsWidgetId)
      ]
      return bc;
    }
    
    function GetServiceFromSession(serviceId)
    {
      var selectedService = _.find($sessionStorage.userProfile.servicesDefaults, {'serviceId' : serviceId});
      return selectedService;
    }

    function getBenchmarks (serviceId) {
      var serviceSelected = GetServiceFromSession(serviceId);
      var peerGroups = serviceSelected.peerGroups;
      return peerGroups.map(mapToSectionWidget);
    }

    function getCategories (serviceId, npsWidgetId) {
      var serviceSelected = GetServiceFromSession(serviceId);
      var categories = serviceSelected.categories;
      return categories;
    }

    function getServices (data) {
      var services = data.sort(sortByName);
      return services
    }

    function mapToSectionWidget (obj) {
      return {
        name: obj.name.trim(),
        id: obj.peerGroupId,
        isDefault: obj.isDefault
      }
    }

    function sortByName (a, b) {
      return naturalSort()(a.name, b.name)
    }

    function getAllDefaultBreakdownTypesUnitPerf () {
      return userProfile.serviceBreakdownDefaults.map(function (b) {
        return {
          id: b.serviceId,
          label: b.defaultBreakdownType
        };
      })
    }

    function updateDefault (serviceId) {
      var services = $sessionStorage.userProfile.servicesDefaults;
      var disableSite = false;
      var disableUnit = false;
      var result = 'Unit';
      var defaultType = 'Unit';
      for (var i = 0; i < services.length; i++) {
        if (services[i].serviceId == serviceId) {
          defaultType = services[i].defaultBreakoutType;
          result = services[i].defaultBreakoutType;
          if (services[i].npsSites.length == 0) {
            disableSite = true;
          }
          else {
            disableSite = false;
          }
          if (services[i].npsUnits.length == 0) {
            disableUnit = true;
          }
          else {
            disableUnit = false;
          }
        }
      }
      if (disableSite == true && disableUnit == true) {
        result = null;
      }
      else if (disableSite == false && disableUnit == true) {
        result = 'Site';
      }
      else if (disableSite == true && disableUnit == false) {
        result = 'Unit';
      }
      else if (disableSite == false && disableUnit == false){
        result = defaultType;
      }
      return result;
    }

    function getDefaultBreakdownTypeForServiceUnitPerf (serviceId) {
      var defaultType = 'Unit';
      var keepLooping = true;
      var setDefaultBreakoutTypeForServices = getAllDefaultBreakdownTypesUnitPerf()
      setDefaultBreakoutTypeForServices.forEach(function (element) {
        if (keepLooping && element.id === serviceId) {
          defaultType = (updateDefault(serviceId));
          // defaultType = element.label;
          keepLooping = false;
        }
      });
      return defaultType;
    }
  }])
