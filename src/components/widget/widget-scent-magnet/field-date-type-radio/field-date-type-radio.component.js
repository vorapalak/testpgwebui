'use strict'

angular.module('fieldDateTypeRadio.component.module', [
    'fieldDateTypeRadio.controller.module'
]).component('fieldDateTypeRadio', {
    bindings: {
        label: '@',
        selected: '=',
        onChange: '&',
        api: '=',
    },
    controller: 'fieldDateTypeRadioController',
    controllerAs: 'vm',
    templateUrl: './components/widget/widget-scent-magnet/field-date-type-radio/field-date-type-radio.html'
})
