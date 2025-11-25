'use strict'

angular.module('screenMetricsScorecardTitleModule.controller', [
  'wizardFooterModule.service'
])
.controller('screenMetricsScorecardTitleController', [
  'wizardFooterService',
  function (wizardFooterService) {
    wizardFooterService.nextShow = false
  }])
