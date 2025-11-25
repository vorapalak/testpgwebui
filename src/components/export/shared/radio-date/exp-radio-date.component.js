angular.module('export.shared.radioDate.component', [])
.component('expRadioDate', {
  templateUrl: 'components/export/shared/radio-date/exp-radio-date.component.html',
  transclude: true,
  bindings: {
    ngModel: '=',
    expValue: '<',
    selected: '='
  },
  controller: ['$rootScope',
    function expRadioDateController ($rootScope) {
      var vm = this
      vm.handleDateChange = handleDateChange

      function handleDateChange (selectedDateType) {
        $rootScope.$broadcast('date-type-selection-changed', selectedDateType)
      }
    }
  ]
})
