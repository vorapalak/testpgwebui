angular.module('export.shared.number-units.component', [])
.component('expNumberUnits', {
  templateUrl: 'components/export/shared/number-units/exp-number-units.html',
  transclude: true,
  bindings: {
    expId: '@',
    expStyle: '@',
    expModel: '=',
    expList: '<',
    expText: '@',
    expValue: '@'
  },
  controller: ['$attrs', function () {
    var vm = this
    vm.createNumberClass = createNumberClass
    vm.expStyle = vm.expStyle || 'form-control'
    vm.expression = expression

    function expression () {
      return [createTextExpression(), 'arr in $ctrl.expList', createValueExpression()].join('')
    }

    function createTextExpression () {
      return vm.expText && 'arr.' + vm.expText + ' for ' || ''
    }

    function createValueExpression () {
      return vm.expValue && ' track by arr.' + vm.expValue || ''
    }

    function createNumberClass () {
      var numberClass = {}
      numberClass[vm.expStyle] = true
      return numberClass
    }
  }]
})
