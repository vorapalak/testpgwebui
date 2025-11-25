'use strict'

angular.module('fieldServiceModule.service', []).factory('serviceSelectionService', [
  function () {
    var serviceSelectionService = {}

    serviceSelectionService.resetSelection = function () {
      serviceSelectionService.serviceList = null
      serviceSelectionService.serviceSelected = null
    }
    return serviceSelectionService
  }])
