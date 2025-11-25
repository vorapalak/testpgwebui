'use strict'

angular.module('widgetScentModule.controller', [
  'fieldPeerGroupModule.service',
  'utilityModule.metrics',
  'widgetScentModule.service'
]).controller('widgetScentController', [
  'fieldPeerGroupService',
  'metrics',
  'widgetScentService', function (
    fieldPeerGroupService,
    metrics,
    widgetScentService) {
    var vm = this
    var metric = vm.widgetDetail.metrics[0]

    vm.isPeerGroupNSelected = false
    vm.isPeerGroupSelected = widgetScentService.isPeerGroupSelected(vm.widgetDetail)
    vm.isBenchmarkSelected = widgetScentService.isBenchmarkSelected(vm.widgetDetail)
    vm.isBenchmarkPeriodAvailable = widgetScentService.isBenchmarkAvailable(vm.widgetDetail) && metrics.isRank(metric)
    vm.isCalibrated = false
    vm.isCmsView = true
    vm.widgetType = widgetScentService.getWidgetTypeDefault(vm.widgetDetail)

    if (vm.isPeerGroupSelected) {
      vm.pgSelected = fieldPeerGroupService.getPeerGroupName(vm.widgetDetail.peerGroups[0], true)
    }

    if (vm.isBenchmarkSelected) {
      vm.bgSelected = vm.widgetDetail.benchmarkGroup.benchmarkBy
    }

    vm.getPeerGroupN = function (resultData) {
      return !metrics.isRank(metric) ? '' : fieldPeerGroupService.getPeerGroupNFromData(resultData)
    }
  }])
