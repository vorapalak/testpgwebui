describe('ndnqiForm', function () {
  const spyObj = jasmine.createSpyObj
  const spy = jasmine.createSpy

  let ctrl, $window, navigator, userProfile, unitTypesApi, benchmarkApi,
    metricApi, categoryApi, $uibModal, globalMessagesService, ndnqiExportApi, scope, _, URL

  beforeEach(module('export.ndnqi.form'))

  beforeEach(inject(function ($componentController, _$rootScope_) {
    navigator = spyObj('navigator', ['msSaveOrOpenBlob'])
    URL = spyObj('URL', ['createObjectURL'])
    $window = {
      history: spyObj('history', ['back']),
      open: spy('open'),
      navigator: navigator,
      URL: URL
    }
    userProfile = {}

    unitTypesApi = spyObj('unitTypesApi', ['query'])
    benchmarkApi = spyObj('benchmarkApi', ['query'])
    metricApi = spyObj('metricApi', ['query'])
    categoryApi = spyObj('categoryApi', ['query'])
    ndnqiExportApi = spyObj('ndnqiExportApi', ['createExport'])
    scope = _$rootScope_.$new()
    $uibModal = spyObj('$uibModal', ['open'])
    globalMessagesService = spyObj('globalMessages', ['addMessage'])
    _ = spyObj('_', ['sortBy', 'findWhere'])
    ctrl = $componentController('ndnqiForm', {
      $window: $window,
      _: _,
      userProfileService: userProfile,
      ndnqiUnitTypesApi: unitTypesApi,
      ndnqiBenchmarkApi: benchmarkApi,
      ndnqiMetricApi: metricApi,
      ndnqiCategoryApi: categoryApi,
      $uibModal: $uibModal,
      globalMessagesService: globalMessagesService,
      ndnqiExportApi: ndnqiExportApi,
      scope: scope
    })
    ctrl.createExport
  }))

  describe('$onInit ()', function () {
    let unitTypes, metrics, metricsCb, benchmarks, benchmarksCb,
      subscales, categoriesCb, testsubscales

    beforeEach(function () {
      userProfile.clientId = {}
      unitTypes = {}
      metrics = spyResource()
      benchmarks = spyResource()
      subscales = spyResource()
      testsubscales = [{
        id: 1,
        label: 'Subscale 1'
      }, {
        id: 2,
        label: 'Subscale 2'
      }]

      unitTypesApi.query.and.returnValue(unitTypes)
      metricApi.query.and.returnValue(metrics)
      benchmarkApi.query.and.returnValue(benchmarks)
      categoryApi.query.and.returnValue(subscales)

      metrics.$promise.then.and.callFake(function (cb) {
        metricsCb = cb
      })

      benchmarks.$promise.then.and.callFake(function (cb) {
        benchmarksCb = cb
      })

      subscales.$promise.then.and.callFake(function (cb) {
        categoriesCb = cb
      })

      ctrl.$onInit()
    })

    it('should load unit types using clientId', function () {
      expect(unitTypesApi.query).toHaveBeenCalledWith({
        clientId: userProfile.clientId
      })
      expect(ctrl.unitTypes).toBe(unitTypes)
    })

    it('should load metrics', function () {
      expect(metricApi.query).toHaveBeenCalled()
      expect(ctrl.metrics).toBe(metrics)
    })

    it('should load benchmarks', function () {
      expect(benchmarkApi.query).toHaveBeenCalled()
      expect(ctrl.benchmarks).toBe(benchmarks)
    })

    it('should load category', function () {
      _.sortBy.and.returnValue(testsubscales)
      categoriesCb([{
        id: 1,
        subscales: [{
          id: 1,
          name: 'Subscale 1'
        }]
      }, {
        id: 2,
        subscales: [{
          id: 2,
          name: 'Subscale 2'
        }]
      }])
      expect(categoryApi.query).toHaveBeenCalled()
      expect(ctrl.subscales).toEqual(testsubscales)
    })

    describe('when metrics load', function () {
      let metric1 = {
        id: {}
      }
      let metric2 = {
        id: {}
      }

      beforeEach(function () {
        metricsCb([metric1, metric2])
      })

      it('should select the first metric available', function () {
        expect(ctrl.selectedMetric).toBe(metric1.id)
      })
    })

    describe('when benchmarks load', function () {
      let benchmark1 = {}
      let benchmark2 = {}

      beforeEach(function () {
        benchmarksCb([benchmark1, benchmark2])
      })

      it('should select the first benchmark available', function () {
        expect(ctrl.selectedBenchmark).toBe(benchmark1)
      })
    })

    describe('unitTypesChanged (selectedUnitTypes', function () {
      const unit1 = {
        label: 'D'
      }
      const unit2 = {
        label: 'A'
      }
      const unit3 = {
        label: 'C'
      }
      const unit4 = {
        label: 'Z'
      }
      const unit5 = {
        label: 'B'
      }
      const unit6 = {
        label: 'F'
      }

      const selectedUnitTypes = [{
        units: [unit1, unit2]
      },
      {
        units: [unit3]
      },
      {
        units: [unit4, unit5, unit6]
      }
      ]

      beforeEach(function () {
        _.sortBy.and.returnValue([unit2, unit5, unit3, unit1, unit6, unit4])
        ctrl.unitTypesChanged(selectedUnitTypes)
      })

      it('should load units for selected unit types ordered by label', function () {
        expect(ctrl.units).toEqual([
          unit2, unit5, unit3, unit1, unit6, unit4
        ])
      })
    })
  })

  describe('ready()', function () {
    function readySpec (fields, ready) {
      var scenario = Object.keys(fields).reduce(function (a, f) {
        return a + ' and ' + f + '.$resolved is ' + fields[f]
      }, '')

      describe(scenario, function () {
        beforeEach(function () {
          Object.keys(fields).forEach(function (f) {
            ctrl[f] = {
              $resolved: fields[f]
            }
          })
        })

        it('should return ' + ready, function () {
          expect(ctrl.isReady()).toBe(ready)
        })
      })
    }

    readySpec({
      unitTypes: true,
      category: true
    }, true)

    readySpec({
      unitTypes: false,
      category: true
    }, false)

    readySpec({
      unitTypes: true,
      category: false
    }, false)

    readySpec({
      unitTypes: undefined,
      category: true
    }, true)
  })

  describe('submit()', function () {
    describe('and form is invalid', function () {
      beforeEach(function () {
        ctrl.scope.form = spyObj('form', ['$valid', '$invalid'])
        spyOn(ctrl, 'createExport')
      })

      it('should NOT submit selected values', function () {
        ctrl.submit()
        expect(ctrl.createExport.calls.any()).toBe(false)
      })
    })

    describe('and form is valid', function () {
      let modal, modalResult, exportPromise, selectedUnits, selectedCategory, selectedUnitTypes, cancellation

      selectedUnits = []
      selectedCategory = []
      selectedUnitTypes = []

      let callbacks = {
        modalResult: null,
        createExportThen: null,
        createExportFinally: null
      }

      beforeEach(function () {
        ctrl.scope.form = {
          $valid: true,
          $invalid: false,
          $setPristine: spy()
        }
        modal = spyObj('modal', ['dismiss'])
        modalResult = spyObj('modalResult', ['then'])
        exportPromise = spyObj('exportPromise', ['then', 'finally'])

        $uibModal.open.and.returnValue(modal)
        modal.result = modalResult
        spyOn(ctrl, 'createExport')
        spyOn(ctrl, 'getSelectedOptions')
        ndnqiExportApi.createExport.and.callFake(function (_, cln) {
          cancellation = cln
          return exportPromise
        })

        setupCallbacks()
        setupSelectedValues()

        ctrl.submit()
      })

      it('should open progress modal', function () {
        expect($uibModal.open).toHaveBeenCalledWith({
          backdrop: 'static',
          component: 'ndnqiDialog'
        })
      })

      it('should request export with selected options', function () {
        expect(ndnqiExportApi.createExport).toHaveBeenCalledWith(jasmine.objectContaining({
          benchmarkId: ctrl.selectedBenchmark.id,
          unitIds: selectedUnits,
          unitTypeIds: selectedUnitTypes,
          metric: ctrl.selectedMetric,
          categories: selectedCategory,
          clientId: userProfile.clientId
        }), jasmine.anything())
      })

      describe('when user closes the modal', function () {
        beforeEach(function () {
          callbacks.modalResult.success()
        })

        it('should cancel the export proccess', function () {
          expect(cancellation.$$state.status).toBe(1)
        })
      })

      describe('when export completes successfully', function () {
        beforeEach(function () {
          $window.navigator = undefined
          callbacks.createExportThen.success()
        })

        it('should open returned url', function () {
          expect($window.open).toHaveBeenCalled()
        })
      })

      describe('when export completes successfully IE', function () {
        beforeEach(function () {
          callbacks.createExportThen.success()
        })

        it('should open returned url', function () {
          expect($window.navigator.msSaveOrOpenBlob).toHaveBeenCalled()
        })
      })

      describe('when export fails', function () {
        describe('and there are no errors', function () {
          beforeEach(function () {
            callbacks.createExportThen.error()
          })

          it('should NOT display error messages', function () {
            expect(globalMessagesService.addMessage.calls.any()).toBe(false)
          })
        })

        describe('and error has occurred', function () {
          const errorMessage = {}

          beforeEach(function () {
            callbacks.createExportThen.error(errorMessage)
          })

          it('should display error message', function () {
            expect(globalMessagesService.addMessage)
              .toHaveBeenCalledWith(errorMessage, 'error')
          })
        })
      })

      describe('always', function () {
        beforeEach(function () {
          callbacks.createExportFinally.success()
        })

        it('should dismiss the modal', function () {
          expect(modal.dismiss).toHaveBeenCalled()
        })

        it('should make the form pristine', function () {
          expect(ctrl.scope.form.$setPristine).toHaveBeenCalledWith(true)
        })
      })
      describe('isEmpty(items)', function () {
        isEmptySpec(0, false, false)
        isEmptySpec(0, true, true)
        isEmptySpec(0, undefined, true)
        isEmptySpec(10, false, false)
        isEmptySpec(10, true, false)
        isEmptySpec(10, undefined, false)

        function isEmptySpec (length, resolved, expected) {
          describe('and there are ' + length + ' items and $resolved is ' +
            resolved,
            function () {
              it('should return ' + expected, function () {
                var items = new Array(length)
                items.$resolved = resolved

                var actual = ctrl.isEmpty(items)
                expect(actual).toBe(expected)
              })
            })
        }
      })

      describe('cancel()', function () {
        beforeEach(function () {
          ctrl.cancel()
        })

        it('should navigate to previous location', function () {
          expect($window.history.back).toHaveBeenCalled()
        })
      })

      function setupSelectedValues () {
        ctrl.selectedBenchmark = {
          id: {}
        }
        ctrl.selectedMetric = {
          id: {}
        }
        ctrl.selectedNumber = {
          label: {}
        }

        ctrl.subscales = selectedCategory
        ctrl.units = selectedUnits
        ctrl.unitTypes = selectedUnitTypes
        ctrl.getSelectedOptions.and.returnValue(ctrl.units)
        ctrl.getSelectedOptions.and.returnValue(ctrl.subscales)
        ctrl.getSelectedOptions.and.returnValue(ctrl.unitTypes)
      }

      function setupCallbacks () {
        setupCallback(modalResult.then, 'modalResult', modalResult)
        setupCallback(exportPromise.then, 'createExportThen', exportPromise)
        setupCallback(exportPromise.finally, 'createExportFinally', exportPromise)
      }

      function setupCallback (spy, callback, returnValue) {
        spy.and.callFake(function (success, error) {
          callbacks[callback] = {
            success: success,
            error: error
          }

          return returnValue
        })
      }
    })
  })

  function spyResource () {
    return {
      $promise: spyPromise()
    }
  }

  function spyPromise () {
    return spyObj('promise', ['then'])
  }
})
