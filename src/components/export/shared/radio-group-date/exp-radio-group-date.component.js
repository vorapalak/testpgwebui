angular.module('export.shared.radioGroupDate.component', [
  'export.shared.radioDate'
]).component('expRadioGroupDate', {
  template: '<div ng-transclude="radioDate"></div>',
  transclude: {
    radioDate: 'expRadioDate'
  }
})
