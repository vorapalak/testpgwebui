angular.module('export.engagement.dialog.component', [
  'export.shared'
])
.component('engagementDialog', {
  templateUrl: 'components/export/engagement/dialog/engagement-dialog.html',
  bindings: {
    close: '&'
  }
})
