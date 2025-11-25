'use strict'

angular.module('fieldRadio.component.module', [
  'fieldRadio.controller.module'
]).component('fieldRadio', {
  bindings: {
    label: '@',
    selected: '=',
    onChange: '&',
    dashboard: '@'
  },
  controller: 'fieldRadioController',
  controllerAs: 'vm',
  templateUrl: './components/widget/widget-scent-magnet/field-radio/field-radio.html'
})