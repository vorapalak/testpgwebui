angular.module('export.shared.validation.component', [])
.component('expValidation', {
  templateUrl: 'components/export/shared/validation/exp-validation.html',
  transclude: {
    body: 'expValidationBody',
    messages: 'expValidationMessage'
  },
  bindings: {
    expFor: '<',
    expWhen: '<'
  },
  controller: [
    function ExpValidationController () {
      this.displayError = displayError

      function displayError () {
        return (this.expWhen === undefined || this.expWhen) &&
          this.expFor.$invalid
      }
    }
  ]
})
