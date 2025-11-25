'use strict'

angular.module('nurseRolesModule.directive', [
  'nurseRolesModule.controller'
]).directive('nurseRoles', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/nurse-roles/nurse-roles.html',
    scope: {
      'npsWidgetTypeId': '@',
      'widgetDetail': '=',
      'onChange': '&',
      'onReset': '&',
      'isExport': '@'
    },
    controller: 'nurserolescontroller',
    controllerAs: 'vm',
    bindToController: true,
  }
}]);