angular.module('export.shared.select.component', [])
.component('expSelect', {
  templateUrl: 'components/export/shared/select/exp-select.html',
  transclude: true,
  bindings: {
    expId: '@',
    expStyle: '@',
    expModel: '=',
    expList: '<',
    expText: '@',
    expValue: '@'
  },
  controller: ['$attrs',
    function ExpSelectController ($attrs) {
      var vm = this
      vm.createSelectClass = createSelectClass
      vm.isRequired = isRequired
      vm.expStyle = vm.expStyle || 'form-control'
      vm.expression = expression

      function expression () {
        return [createTextExpression(), 'obj in $ctrl.expList', createValueExpression()].join('')
      }

      function isRequired () {
        return 'expRequired' in $attrs
      }

      function createTextExpression () {
        return vm.expText && 'obj.' + vm.expText + ' for ' || ''
      }

      function createValueExpression () {
        return vm.expValue && ' track by obj.' + vm.expValue || ''
      }

      function createSelectClass () {
        var selectClass = {}
        selectClass[vm.expStyle] = true
        return selectClass
      }
    }
  ]
})
