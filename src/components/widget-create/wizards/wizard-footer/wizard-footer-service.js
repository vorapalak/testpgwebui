'use strict'

angular.module('wizardFooterModule.service', [])
.factory('wizardFooterService', [function () {
  var wizardService = {}

  wizardService.nextShow = true
  wizardService.createShow = true

  return wizardService
}])
