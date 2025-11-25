angular.module('export.shared.fieldGroup.component', [])
.component('expFieldGroup', {
  template: '<div class="form-group" ng-transclude></div>',
  transclude: true
})
