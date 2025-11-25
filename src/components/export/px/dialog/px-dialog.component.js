angular.module('export.px.dialog.component', [
  'export.shared'
])
.component('pxDialog', {
  templateUrl: 'components/export/px/dialog/px-dialog.html',
  bindings: {
    close: '&'
  }
})
