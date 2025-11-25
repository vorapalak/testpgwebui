'use strict'

angular.module('magnetSoiFooterModule.directive', ['magnetSoiFooterModule.controller']).directive('magnetWidgetScentFooter', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/magnet-widget-scent-footer/magnet-widget-scent-footer.html',
    scope: {
      'npsWidgetTypeId': '@'
    },
    controller: 'magnetSoiFooterController',
    controllerAs: 'soiFooterVm',
    bindToController: true
  }
}])
