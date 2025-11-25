angular.module('export.shared.cancelableDialog.component', [
  'export.shared.dialog'
])
.component('expCancelableDialog', {
  templateUrl: 'components/export/shared/cancelable-dialog/exp-cancelable-dialog.html',
  transclude: {
    header: 'expCancelableDialogHeader',
    body: 'expCancelableDialogBody',
    confirmation: 'expCancelableDialogConfirmation'
  },
  bindings: {
    close: '&'
  },
  controller: [
    function ExpCancelableDialogController () {
      const ctrl = this

      ctrl.displayConfirmation = false

      ctrl.cancel = cancel
      ctrl.confirm = confirm
      ctrl.abort = abort

      function cancel () {
        ctrl.displayConfirmation = true
      }

      function confirm () {
        ctrl.close()
      }

      function abort () {
        ctrl.displayConfirmation = false
      }
    }
  ]
})
