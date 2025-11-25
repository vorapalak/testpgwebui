'use strict'

angular.module('fieldServiceModule.controller', [
  'fieldServiceModule.service',
  'pxUnitPerfScentModule',
  'utilityModule.arrays'
]).controller('fieldServiceController', [
  '$rootScope',
  '$scope',
  'serviceSelectionService',
  'pxUnitPerfScentService',
  '_',
  function (
    $rootScope,
    $scope,
    serviceSelectionService,
    pxUnitPerfScentService,
    _
  ) {
    var fieldVm = this

    fieldVm.serviceSelectionService = serviceSelectionService
    fieldVm.serviceSelectionService.resetSelection()

    initServices()

    function initServices () {
      setDefaultService()
    }

    function setDefaultService () {
      if (typeof fieldVm.widgetDetail.services !== 'undefined' && fieldVm.widgetDetail.services !== null) {
        fieldVm.serviceList = _.sortBy(fieldVm.widgetDetail.services, function (service) { return service.name.toLowerCase() })
        setDefaultSelected()
        saveService()
      }
    }

    fieldVm.setService = function () {
      saveService()
    }

    function setDefaultSelected () {
      if (fieldVm.defaultSelected) { fieldVm.serviceList.unshift(fieldVm.defaultSelected) }
      fieldVm.serviceSelected = fieldVm.serviceList[0]
    }

    function saveService () {
      serviceSelectionService.serviceList = fieldVm.serviceList
      serviceSelectionService.serviceSelected = fieldVm.serviceSelected
      fieldVm.onChange(serviceSelectionService)
    }

    $scope.$on('px-unit-perf-scent-reset', function (event, args) {
      if (!fieldVm.onReset && typeof pxUnitPerfScentService.prevServiceSelected !== 'undefined' && pxUnitPerfScentService.prevServiceSelected !== null) {
        resetFieldService(pxUnitPerfScentService)
      }
    }, true)

    function resetFieldService (service) {
      fieldVm.serviceSelected = _.findWhere(fieldVm.serviceList, {id: service.prevServiceSelected.id})
      serviceSelectionService.serviceList = fieldVm.serviceList
      serviceSelectionService.serviceSelected = fieldVm.serviceSelected
      fieldVm.onChange(serviceSelectionService)
    }
  }
])
