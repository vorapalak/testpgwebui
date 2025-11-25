angular.module('export.shared.dialog.component', [])
.component('expDialog', {
  templateUrl: 'components/export/shared/dialog/exp-dialog.html',
  transclude: {
    header: 'expDialogHeader',
    body: 'expDialogBody',
    footer: 'expDialogFooter'
  }
})
