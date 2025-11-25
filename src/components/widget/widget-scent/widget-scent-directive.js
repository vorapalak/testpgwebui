'use strict'

angular.module('widgetScentModule').directive('widgetScent', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent/widget-scent.html',
    scope: {
      'property': '=',
      'widgetId': '@',
      'widgetTypeId': '@',
      'chartTypeId': '@',
      'widgetDetail': '=',
      'benchmarkPeriod': '=',
      'magnetHideScent': '=',
      'resultData': '='
    },
    controller: 'ScentController',
    controllerAs: 'vm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('widgetScentModule').controller('ScentController', [
  '$scope',
  '$state',
  'boardService',
  '$sessionStorage',
  'fieldPeerGroupService',
  'metrics', function (
    $scope,
    $state,
    boardService,
    $sessionStorage,
    fieldPeerGroupService,
    metrics) {
    var vm = this

    vm.isPeerGroupNSelected = false
    vm.isPeerGroupSelected = true
    vm.isBenchmarkSelected = true
    vm.isTopBoxRank = false
    vm.isRank = false
    vm.isBenchmarkPeriodAvailable = false
    vm.isCalibrated = false
    vm.isCmsView = true
    vm.widgetType = vm.widgetDetail.widgetType.defaultName
    const widgetType = {
      SurveyItemComparisonWidget: 2,
      ScorecardTileWidget: 3,
      BreakoutComparisonWidget: 4
    }

    if (typeof vm.widgetDetail === undefined || vm.widgetDetail === null || vm.widgetDetail.peerGroups === null) {
      vm.isPeerGroupSelected = false
    } else {
      vm.pgSelected = fieldPeerGroupService.getPeerGroupName(vm.widgetDetail.peerGroups[0], true)
    }

    if (typeof vm.widgetDetail === undefined || vm.widgetDetail === null || vm.widgetDetail.benchmarkGroup === null) {
      vm.isBenchmarkSelected = false
    } else {
      vm.bgSelected = vm.widgetDetail.benchmarkGroup.benchmarkBy
    }

    vm.isRank = metrics.isRank(vm.widgetDetail.metrics[0]);

  // benchmark period logic
    if (typeof vm.widgetDetail.widgetType !== 'undefined' && vm.widgetDetail.widgetType !== null) {
      if ((vm.widgetDetail.widgetType.id === widgetType.BreakoutComparisonWidget ||
          vm.widgetDetail.widgetType.id === widgetType.SurveyItemComparisonWidget ||
          vm.widgetDetail.widgetType.id === widgetType.ScorecardTileWidget) && vm.isRank === true) {
        vm.isBenchmarkPeriodAvailable = true
      }
    }

  // gets the 'value' of the metric name coming from the database
    function getMetricNameValue (name) {
      for (var i = 0; i < metrics.length; i++) {
        if (metrics[i].name === name) {
          return metrics[i].value
        }
      }
    }

    vm.peerGroupNValidate = function (resultData) {
      if (!fieldPeerGroupService.peerGroupNHasData(resultData) && !vm.isPeerGroupSelected) {
        return true
      }
      return !fieldPeerGroupService.peerGroupNlessThanValueCompared(resultData)
    }
    vm.getPeerGroupN = function (resultData) {
      return !vm.isRank ? '' : fieldPeerGroupService.getPeerGroupNFromData(resultData)
    }
  }])
