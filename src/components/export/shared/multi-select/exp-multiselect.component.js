angular.module('export.shared.multiselect.component', ['ivh.treeview'])
.component('expMultiselect', {
  require: {
    ngModel: 'ngModel'
  },
  templateUrl: 'components/export/shared/multi-select/exp-multiselect.component.html',
  bindings: {
    items: '=ngModel',
    selectAll: '@',
    filter: '@',
    expChange: '&'
  },
  controller: ['ivhTreeviewMgr', '$scope',
    function (ivhTreeviewMgr, scope) {
      var vm = this

      vm.handleSelect = handleSelect
      vm.handleSelectAll = handleSelectAll
      vm.filterStyle = {
        visibility: vm.filter && 'visible' || 'hidden'
      }
      vm.allItems = false

      function handleSelect () {
        vm.allItems = vm.items.every(function (item) {
          return item.selected
        })

        validate()
        notifyChanges()
      }

      function handleSelectAll (selected) {
        ivhTreeviewMgr.selectAll(vm.items, selected)
        validate()
        notifyChanges()
      }

      function validate () {
        vm.ngModel.$validate()
      }

      function notifyChanges () {
        vm.expChange({
          selectedItems: vm.items.filter(function (item) {
            return item.selected
          })
        })
      }

      scope.$watchCollection('$ctrl.items', function () {
        vm.handleSelect()
      })
    }
  ]
})
