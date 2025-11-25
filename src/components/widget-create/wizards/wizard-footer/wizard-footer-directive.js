'use strict'

angular.module('wizardFooterModule.directive', ['wizardFooterModule.controller', 'wizardCancelConfirmModule'])
.directive('wizardFooter', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-footer/wizard-footer.html',
    scope: {
      cancel: '@',
      cancelConfirm: '@',
      previous: '@',
      next: '@',
      last: '@'
    },
    controller: 'wizardFooterController',
    controllerAs: 'wFooterVm',
    bindToController: true
  }
}])
