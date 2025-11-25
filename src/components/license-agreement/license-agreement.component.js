angular.module('licenseAgreementModule.component', [])
.component('licenseAgreement', {
  bindings: {
    close: '&',
    dismiss: '&',
    resolve: '<'
  },
  templateUrl: './components/license-agreement/license-agreement.html',
  controller: [function () {
    this.agree = false
    this.hasAccepted = this.resolve.hasAccepted
    this.accept = accept
    this.decline = decline

    function accept () {
      this.close()
    }

    function decline () {
      this.dismiss()
    }
  }]
})
