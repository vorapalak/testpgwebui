describe('exp-multiselect component', function () {
  const spy = jasmine.createSpy

  var treeview, scope, $componentController, controller

  beforeEach(module('export.shared.multiselect.component'))

  beforeEach(inject(function (_$componentController_, _$rootScope_, _ivhTreeviewMgr_) {
    $componentController = _$componentController_
    scope = _$rootScope_.$new()
    treeview = _ivhTreeviewMgr_
  }))

  describe('handleSelectAll(selected)', function () {
    var selected = {}
    var ngModelSpy, isolatedScope, change

    const item1 = {selected: false}
    const item2 = {selected: true}
    const item3 = {selected: true}
    const item4 = {selected: false}

    beforeEach(function () {
      spyOn(treeview, 'selectAll')
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate'])
      change = spy()
      controller = createController({
        ivhTreeviewMgr: treeview,
        scope: scope
      }, {
        expChange: change,
        items: [item1, item2, item3, item4]
      })

      controller.ngModel = ngModelSpy

      controller.handleSelectAll(selected)
      isolatedScope = controller
    })

    it('should call treeview\'s select all with items', function () {
      expect(treeview.selectAll).toHaveBeenCalledWith(isolatedScope.items, selected)
    })

    it('should validate model', function () {
      expect(ngModelSpy.$validate).toHaveBeenCalled()
    })

    it('should notify changes', function () {
      expect(change).toHaveBeenCalledWith({
        selectedItems: [item2, item3]
      })
    })
  })

  describe('handleSelect()', function () {
    var isolatedScope, ngModelSpy, change

    const item1 = {selected: true}
    const item2 = {selected: true}
    const item3 = {selected: true}
    const item4 = {selected: false}

    beforeEach(function () {
      spyOn(treeview, 'selectAll')
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate'])
      change = spy()

      controller = createController({
        $scope: scope,
        ivhTreeviewMgr: treeview
      }, {
        expChange: change,
        items: [item1, item2, item3, item4]
      })

      controller.ngModel = ngModelSpy
      isolatedScope = controller

      isolatedScope.handleSelect()
    })

    it('should validate model', function () {
      expect(ngModelSpy.$validate).toHaveBeenCalled()
    })

    it('should notify changes', function () {
      expect(change).toHaveBeenCalledWith({
        selectedItems: [item1, item2, item3]
      })
    })

    describe('and all items are selected', function () {
      beforeEach(function () {
        isolatedScope.items = [
          { id: 1, label: 'test1', selected: true },
          { id: 2, label: 'test2', selected: true }
        ]
      })

      it('should check "select all" checkbox', function () {
        isolatedScope.handleSelect()
        expect(isolatedScope.allItems).toBe(true)
      })
    })

    describe('and at least one item is not selected', function () {
      beforeEach(function () {
        isolatedScope.items = [
                { id: 1, label: 'test1', selected: true },
               { id: 2, label: 'test2', selected: false }
        ]
      })

      it('should uncheck "select all" checkbox', function () {
        isolatedScope.handleSelect()
        expect(isolatedScope.allItems).toBe(false)
      })
    })

    describe('filterStyle', function () {
      describe('when filter attribute has value', function () {
        var isolatedScope,
          bindingsParams

        beforeEach(function () {
          bindingsParams = {
            filter: 'value'
          }

          controller = createController({
            $scope: scope,
            ivhTreeviewMgr: treeview
          }, bindingsParams
                )
          controller.items = []
          isolatedScope = controller
        })

        it('should have visibility: visible', function () {
          var style = isolatedScope.filterStyle
          expect(style).toEqual(jasmine.objectContaining({
            visibility: 'visible'
          }))
        })
      })

      describe('when filter attribute was not provided', function () {
        var isolatedScope

        beforeEach(function () {
          scope.items = []

          controller = createController({
            $scope: scope,
            ivhTreeviewMgr: treeview
          })

          isolatedScope = controller
        })

        it('should have visibility: hidden', function () {
          var style = isolatedScope.filterStyle

          expect(style).toEqual(jasmine.objectContaining({
            visibility: 'hidden'
          }))
        })
      })
    })
  })

  describe('controller(..)', function () {
    var ngModelSpy

    beforeEach(function () {
      scope.items = []
      ngModelSpy = jasmine.createSpyObj('ngModel', ['$validate'])
      controller = createController({
        $scope: scope,
        ivhTreeviewMgr: treeview
      })
      controller.ngModel = ngModelSpy
      spyOn(controller, 'handleSelect')
    })

    it('should uncheck the "select all" checkbox', function () {
      scope.$digest()
      expect(controller.handleSelect).toHaveBeenCalled()
    })
  })

  function createController (injections, bindings) {
    return $componentController('expMultiselect', injections, bindings)
  }
})
