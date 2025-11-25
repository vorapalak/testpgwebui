angular.module('export.shared.fieldMessage.component', [])
.component('expFieldMessage', {
  template: '<div ng-class="$ctrl.className"><span class="help-block" ng-transclude></span></div>',
  transclude: true,
  bindings: {
    expType: '@'
  },
  controller: [
    function ExpFieldMessageController () {
      this.className = null
      this.$onInit = $onInit

      function $onInit () {
        this.className = {}
        this.className['has-' + (this.expType || 'error')] = true
      }
    }
  ]
})
