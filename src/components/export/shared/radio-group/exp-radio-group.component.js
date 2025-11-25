angular.module('export.shared.radioGroup.component', [
  'export.shared.radio'
])
.component('expRadioGroup', {
  template: '<div ng-transclude="radio"></div>',
  transclude: {
    radio: 'expRadio'
  }
})
