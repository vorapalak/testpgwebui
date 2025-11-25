angular.module('export.nsci.dialog.component', [
  'export.shared'
])
.component('nsciDialog', {
  templateUrl: 'components/export/nsci/dialog/nsci-dialog.html',
  bindings: {
    close: '&'
  }
})
