angular.module('export.shared.radio.component', [])
.component('expRadio', {
  templateUrl: 'components/export/shared/radio/exp-radio.component.html',
  transclude: true,
  bindings: {
    ngModel: '=',
    expValue: '<'
  },
  controller: [
    function ExpRadioController () {
    }
  ]
})
