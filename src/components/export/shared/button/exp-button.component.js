angular.module('export.shared.button.component', [])
.component('expButton', {
  templateUrl: 'components/export/shared/button/exp-button.html',
  transclude: true,
  bindings: {
    expType: '@',
    expStyle: '@',
    expClick: '&'
  },
  controller: [
    function ExpButtonController () {
      this.expType = this.expType || 'button'
      this.expStyle = this.expStyle || 'default'
      this.styleClass = styleClass

      function styleClass () {
        var cl = {}
        cl['btn-' + this.expStyle] = true
        return cl
      }
    }
  ]
})
