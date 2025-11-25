'use strict'

angular.module('widgetScentModule.component', [
  'widgetScentModule.controller'
]).component('widgetScent', {
  templateUrl: './components/widget/widget-scent/widget-scent.html',
  bindings: {
    'widgetDetail': '=',
    'benchmarkPeriod': '=',
    'resultData': '='
  },
  controller: 'widgetScentController'
})
