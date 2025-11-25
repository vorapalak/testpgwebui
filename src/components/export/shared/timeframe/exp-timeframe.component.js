angular.module('export.shared.timeframe.component', [])
.component('expTimeframe', {
  require: {ngModel: 'ngModel'},
  templateUrl: 'components/export/shared/timeframe/exp-timeframe.html',
  bindings: {
    selected: '=ngModel',
    timeframe: '='
  },
  controller: ['$scope',
    function ExpTimeFrameController (scope) {
      var vm = this
      vm.quarterChanged = quarterChanged
      vm.yearChanged = yearChanged

      function quarterChanged () {
        vm.ngModel.$validate()
      }

      function yearChanged (year, resetQuarter) {
        vm.yearQuarters = vm.timeframe.filter(function (tf) {
          return tf.year === year
        })[0].quarters

        if (resetQuarter) {
          vm.ngModel.$modelValue.quarter = last(vm.yearQuarters).id
          vm.ngModel.$render()
          vm.ngModel.$validate()
        }
      }

      scope.$watchCollection(function () {
        return vm.timeframe
      }, function (timeframe) {
        if (!vm.timeframe.length) return
        vm.yearChanged(vm.ngModel.$modelValue.year, false)
      })

      scope.$watchCollection(function () {
        return vm.ngModel.$modelValue;
      }, function (newValue, oldValue) {
        if(oldValue == null) return;

        if(newValue.year != oldValue.year) {
          var q = newValue.quarter;
          yearChanged(newValue.year, true);
          vm.ngModel.$modelValue.quarter = q;
      }
    });

      function last (array) {
        return array[array.length - 1]
      }
    }
  ]
})
