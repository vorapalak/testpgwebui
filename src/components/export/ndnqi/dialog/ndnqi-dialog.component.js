angular.module('export.ndnqi.dialog.component', [
  'export.shared'
])
.component('ndnqiDialog', {
  templateUrl: 'components/export/ndnqi/dialog/ndnqi-dialog.html',
  bindings: {
    close: '&'
  }
})