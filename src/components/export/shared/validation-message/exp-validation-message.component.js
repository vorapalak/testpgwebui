angular.module('export.shared.validationMessage.component', [
  'export.shared.validation'
])
.component('expValidationMessage', {
  templateUrl: 'components/export/shared/validation-message/exp-validation-message.html',
  transclude: true,
  require: {
    validationCtrl: '^expValidation'
  },
  bindings: {
    expFor: '@'
  },
  controller: [
    function ExpValidationMessageController () {
      this.shouldDisplay = shouldDisplay

      function shouldDisplay () {
        return !this.expFor || this.validationCtrl.expFor.$error[this.expFor]
      }
    }
  ]
})
