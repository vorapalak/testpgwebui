'use strict'

angular.module('fieldSectionWidget.component.module', [
  'fieldSectionWidget.controller.module'
]).component('fieldSectionWidget', {
  require: 'ngModel',
  bindings: {
    label: '@',
    items: '<ngModel',
    selected: '=',
    onChange: '&'
  },
  controller: 'fieldSectionWidgetController',
  controllerAs: 'vm',
  templateUrl: './components/widget/widget-scent-magnet/field-section-widget/field-section-widget.template.html'
})

