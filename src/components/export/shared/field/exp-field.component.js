angular.module('export.shared.field.component', [])
.component('expField', {
  templateUrl: 'components/export/shared/field/exp-field.html',
  transclude: {
    title: '?expFieldTitle',
    body: 'expFieldBody',
    footer: '?expFieldFooter'
  }
})
