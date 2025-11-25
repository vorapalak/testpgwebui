describe('nsciForm', function () {
  const spyObj = jasmine.createSpyObj
  const spy = jasmine.createSpy

  let ctrl, componentController, $window, navigator, URL, userProfile, unitTypesApi, benchmarkApi, metricApi,
    timeframeApi, measureApi, $uibModal, globalMessagesService, nsciExportApi, scope, timeFrameUtility

  beforeEach(module('export.nsci.form'))

  beforeEach(inject(function (_$componentController_, _$rootScope_) {
    navigator = spyObj('navigator', ['msSaveOrOpenBlob'])
    URL = spyObj('URL', ['createObjectURL'])
    $window = { history: spyObj('history', ['back']), open: spy('open'), navigator: navigator, URL: URL }
    userProfile = {}
    unitTypesApi = spyObj('unitTypesApi', ['query'])
    benchmarkApi = spyObj('benchmarkApi', ['query'])
    metricApi = spyObj('metricApi', ['query'])
    timeframeApi = spyObj('timeframeApi', ['nscicustomtimeframequery'])
    measureApi = spyObj('measureApi', ['query'])
    nsciExportApi = spyObj('nsciExportApi', ['createExport'])
    scope = _$rootScope_.$new()

    timeFrameUtility = spyObj('timeFrameUtility', ['getQuarterYear', 'getCorrespondingYearQuarterStart']);
    timeFrameUtility.getQuarterYear.and.returnValue({ year: 2017, quarter: 4 });
    timeFrameUtility.getCorrespondingYearQuarterStart.and.returnValue({ year: 2016, quarter: 1 });

    $uibModal = spyObj('$uibModal', ['open'])
    globalMessagesService = spyObj('globalMessages', ['addMessage'])
    componentController = _$componentController_
    ctrl = componentController('nsciForm', {
      $window: $window,
      userProfileService: userProfile,
      nsciUnitTypesApi: unitTypesApi,
      nsciMeasureApi: measureApi,
      nsciBenchmarkApi: benchmarkApi,
      nsciMetricApi: metricApi,
      npsExportTimeframeApi: timeframeApi,
      $uibModal: $uibModal,
      globalMessagesService: globalMessagesService,
      nsciExportApi: nsciExportApi,
      scope: scope,
      timeFrameUtility: timeFrameUtility
    })
    ctrl.createExport
  }))

  describe('$onInit ()', function () {
    let unitTypes, measures, metrics, metricsCb, benchmarks, benchmarksCb,
      timeframe, timeframesCb

    beforeEach(function () {
      userProfile.clientId = {}
      unitTypes = {}
      measures = {}
      metrics = spyResource()
      benchmarks = spyResource()
      timeframe = spyResource()
      timeframesCb = []

      unitTypesApi.query.and.returnValue(unitTypes)
      measureApi.query.and.returnValue(measures)
      metricApi.query.and.returnValue(metrics)
      benchmarkApi.query.and.returnValue(benchmarks)
      timeframeApi.nscicustomtimeframequery.and.returnValue(timeframe)

      metrics.$promise.then.and.callFake(function (cb) {
        metricsCb = cb
      })

      benchmarks.$promise.then.and.callFake(function (cb) {
        benchmarksCb = cb
      })

      timeframe.$promise.then.and.callFake(function (cb) {
        timeframesCb.push(cb)
        return timeframe.$promise
      })

      ctrl.$onInit()
    })

    it('should load unit types using clientId', function () {
      expect(unitTypesApi.query).toHaveBeenCalledWith({ clientId: userProfile.clientId })
      expect(ctrl.unitTypes).toBe(unitTypes)
    })

    it('should load measures', function () {
      expect(measureApi.query).toHaveBeenCalled()
      expect(ctrl.measures).toBe(measures)
    })

    it('should load metrics', function () {
      expect(metricApi.query).toHaveBeenCalled()
      expect(ctrl.metrics).toBe(metrics)
    })

    it('should load benchmarks', function () {
      expect(benchmarkApi.query).toHaveBeenCalled()
      expect(ctrl.benchmarks).toBe(benchmarks)
    })

    it('should load timeframe', function () {
      expect(timeframeApi.nscicustomtimeframequery).toHaveBeenCalled()
      expect(ctrl.timeframe).toBe(timeframe)
    })

    describe('when metrics load', function () {
      let metric1 = { id: {} }
      let metric2 = { id: {} }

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

    describe('when timeframes load', function () {
      //const timeframe2014 = createTimeframe(2014)
      const timeframe2015 = createTimeframe(2015)
      const timeframe2016 = createTimeframe(2016)
      const timeframe2017 = createTimeframe(2017)
      const timeframes = [timeframe2017, timeframe2016, timeframe2015]
      const results = []

      beforeEach(function () {
        timeframesCb.forEach(function (cb) {
          const result = cb(timeframes)
          results.push(result)
        })
      })

      it('should select the oldest year and quarter as starting date', function () {
        expect(ctrl.selectedTimeframeStart.year).toBe(2016)
        expect(ctrl.selectedTimeframeStart.quarter).toBe(1)
      })

      it('should select the latest year and quarter as ending date', function () {
        expect(ctrl.selectedTimeframeEnd.year).toBe(2017)
        expect(ctrl.selectedTimeframeEnd.quarter).toBe(4)
      })

      function createTimeframe(year) {
        return {
          year: year,
          quarters: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]
        }
      }
    })
  })

  describe('uniTypesChanged (selectedUnitTypes)', function () {
    const unit1 = { label: 'D' }
    const unit2 = { label: 'A' }
    const unit3 = { label: 'C' }
    const unit4 = { label: 'Z' }
    const unit5 = { label: 'B' }
    const unit6 = { label: 'F' }

    const selectedUnitTypes = [
      { units: [unit1, unit2] },
      { units: [unit3] },
      { units: [unit4, unit5, unit6] }
    ]

    beforeEach(function () {
      ctrl.unitTypesChanged(selectedUnitTypes)
    })

    it('should load units for selected unit types ordered by label', function () {
      expect(ctrl.units).toEqual([
        unit2, unit5, unit3, unit1, unit6, unit4
      ])
    })
  })

  describe('ready()', function () {
    function readySpec(fields, ready) {
      var scenario = Object.keys(fields).reduce(function (a, f) {
        return a + ' and ' + f + '.$resolved is ' + fields[f]
      }, '')

      describe(scenario, function () {
        beforeEach(function () {
          Object.keys(fields).forEach(function (f) {
            ctrl[f] = { $resolved: fields[f] }
          })
        })

        it('should return ' + ready, function () {
          expect(ctrl.isReady()).toBe(ready)
        })
      })
    }

    readySpec({
      measures: true,
      unitTypes: true,
      timeframe: true
    }, true)

    readySpec({
      measures: false,
      unitTypes: true,
      timeframe: true
    }, false)

    readySpec({
      measures: true,
      unitTypes: false,
      timeframe: true
    }, false)

    readySpec({
      measures: true,
      unitTypes: true,
      timeframe: false
    }, false)

    readySpec({
      measures: true,
      unitTypes: undefined,
      timeframe: true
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
      let modal, modalResult, exportPromise, selectedUnits, selectedMeasures, selectedUnitTypes,
        cancellation

      selectedUnits = []
      selectedMeasures = []
      selectedUnitTypes = []

      let callbacks = {
        modalResult: null,
        createExportThen: null,
        createExportFinally: null
      }

      beforeEach(function () {
        ctrl.scope.form = { $valid: true, $invalid: false, $setPristine: spy() }
        modal = spyObj('modal', ['dismiss'])
        modalResult = spyObj('modalResult', ['then'])
        exportPromise = spyObj('exportPromise', ['then', 'finally'])

        $uibModal.open.and.returnValue(modal)
        modal.result = modalResult
        spyOn(ctrl, 'createExport')
        spyOn(ctrl, 'getSelectedOptions')
        nsciExportApi.createExport.and.callFake(function (_, cln) {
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
          component: 'nsciDialog'
        })
      })
      it('should request export with selected options', function () {
        expect(nsciExportApi.createExport).toHaveBeenCalledWith(jasmine.objectContaining({
          timeframeStartYear: ctrl.selectedTimeframeStart.year,
          timeframeStartQuarterId: ctrl.selectedTimeframeStart.quarter,
          timeframeEndYear: ctrl.selectedTimeframeEnd.year,
          timeframeEndQuarterId: ctrl.selectedTimeframeEnd.quarter,
          benchmarkId: ctrl.selectedBenchmark.id,
          metric: ctrl.selectedMetric,
          unitsIds: selectedUnits,
          measuresIds: selectedMeasures,
          unitsTypeIds: selectedUnitTypes,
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

      function setupSelectedValues() {
        ctrl.selectedBenchmark = { id: {} }
        ctrl.selectedMetric = { id: {} }
        ctrl.selectedTimeframeStart = { year: {}, quarter: {} }
        ctrl.selectedTimeframeEnd = { year: {}, quarter: {} }
        ctrl.selectedNumber = { label: {} }
        ctrl.units = selectedUnits
        ctrl.measures = selectedMeasures
        ctrl.unitTypes = selectedUnitTypes
        ctrl.getSelectedOptions.and.returnValue(ctrl.units)
        ctrl.getSelectedOptions.and.returnValue(ctrl.measures)
        ctrl.getSelectedOptions.and.returnValue(ctrl.unitTypes)
      }

      function setupCallbacks() {
        setupCallback(modalResult.then, 'modalResult', modalResult)
        setupCallback(exportPromise.then, 'createExportThen', exportPromise)
        setupCallback(exportPromise.finally, 'createExportFinally', exportPromise)
      }

      function setupCallback(spy, callback, returnValue) {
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

  function spyResource() {
    return {
      $promise: spyPromise()
    }
  }

  function spyPromise() {
    return spyObj('promise', ['then'])
  }
})