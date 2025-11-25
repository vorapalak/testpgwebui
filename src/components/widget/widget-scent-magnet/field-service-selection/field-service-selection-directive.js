'use strict'

angular.module('fieldServiceModule.directive', [
  'fieldServiceModule.controller'
]).directive('fieldService', [
  function () {
    return {
      restrict: 'A',
      templateUrl: './components/widget/widget-scent-magnet/field-service-selection/field-service-selection.html',
      scope: {
        'widgetDetail': '=',
        'defaultSelected': '=',
        'onChange': '&',
        'onReset': '&?'
      },
      controller: 'fieldServiceController',
      controllerAs: 'fieldVm',
      bindToController: true
    }
  }])

