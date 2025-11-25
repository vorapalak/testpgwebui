'use strict'

angular.module('fieldPeerGroupModule.directive', ['fieldPeerGroupModule.controller'])
.directive('fieldPeerGroup', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-peer-group/field-peer-group.html',
    scope: {},
    controller: 'fieldPeerGroupController',
    controllerAs: 'fieldVm',
    bindToController: true
  }
}])
