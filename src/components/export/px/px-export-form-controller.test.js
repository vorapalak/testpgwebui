describe('pxExportFormController', function () {
  let ctrl,
    scope,
    _,
    treeview,
    helper,
    globalMessages,
    $window,
    navigator,
    URL,
    $controller,
    $uibModal,
    $sessionStorage,
    pxDateApi,
    timeFrameUtility

  const spy = jasmine.createSpy
  const spyObj = jasmine.createSpyObj
  const objContaining = jasmine.objectContaining

  beforeEach(module('pxExportForm.controller'))

  beforeEach(inject(function (_$controller_, $rootScope) {
    $controller = _$controller_
    scope = $rootScope.$new()
    _ = spyObj('_', ['find', 'first'])
    treeview = spyObj('treeview', ['selectAll'])
    globalMessages = spyObj('globalMessages', ['addMessage'])
    navigator = spyObj('navigator', ['msSaveOrOpenBlob'])
    URL = spyObj('URL', ['createObjectURL'])
    $window = { open: spy(), history: spyObj('history', ['back']), navigator: navigator, URL: URL }
    $uibModal = spyObj('$uibModal', ['open'])
    pxDateApi = spyObj('pxDateApi', ['query'])

    timeFrameUtility = spyObj('timeFrameUtility', ['getCorrespondingYearQuarterStart']);
    timeFrameUtility.getCorrespondingYearQuarterStart.and.returnValue({ year: 2016, quarter: 1 });

    $sessionStorage

    helper = spyObj('helper', [
      'getServices',
      'getUnits',
      'getCategories',
      'getQuestions',
      'unselectQuestions',
      'getPeergroups',
      'getPxCustomTimeframe',
      'getSelectedIds',
      'getSelectedUnits',
      'createExport',
      'getAllSelectedQuestionFromFilteredIds',
      'getCategoriesWithQuestionsSelected',
      'removeDuplicateQuestions',
      'getSelectedDateType',
      'getDefaultBreakdownTypeForService',
      'getUnitsByServiceBreakout'
    ])
  }))

  describe('initialize', function () {
    var services = [{}]
    var timeframe = spyResource()
    var units = []
    var peergroups = []
    var categories = []
    var questions = []
    var servicesMock = { id: 5, sites: [{}] }
    var dateTypes = spyResource()
    var dateTypesCb
    var timeframesCb;

    beforeEach(function () {
      helper.getServices.and.returnValue(services)
      helper.getPxCustomTimeframe.and.returnValue(timeframe)
      helper.getCategories.and.returnValue(categories)
      helper.getPeergroups.and.returnValue(peergroups)
      helper.getQuestions.and.returnValue(questions)
      helper.removeDuplicateQuestions.and.returnValue(questions)
      helper.getSelectedDateType.and.returnValue(dateTypes)
      helper.getUnitsByServiceBreakout.and.returnValue(units)
      pxDateApi.query.and.returnValue(dateTypes)
      timeframesCb = [];

      dateTypes.$promise.then.and.callFake(function (cb) {
        dateTypesCb = cb
      })

      timeframe.$promise.then.and.callFake(function (cb) {
        timeframesCb.push(cb)
        return timeframe.$promise
      });

      _.find.and.returnValue(servicesMock)

      $sessionStorage = { userProfile: { services: servicesMock } }

      ctrl = $controller('PxExportFormController', {
        $scope: scope,
        _: _,
        $window: $window,
        ivhTreeviewMgr: treeview,
        pxExportFormHelper: helper,
        globalMessagesService: globalMessages,
        $uibModal: $uibModal,
        $sessionStorage: $sessionStorage,
        timeFrameUtility: timeFrameUtility
      })
    })

    it('should load services', function () {
      expect(helper.getServices).toHaveBeenCalled()
      expect(ctrl.services).toBe(services)
    })

    it('should select the first service available', function () {
      expect(ctrl.selectedService).toBe(services[0])
    })

    it('should load timeframe', function () {
      expect(helper.getPxCustomTimeframe).toHaveBeenCalled()
      expect(ctrl.timeframe).toBe(timeframe)
    })

    describe('selected service changes', function () {
      var findCb
      beforeEach(function () {
        ctrl.selectedService = servicesMock
        _.find.and.callFake(function (item, cb) {
          findCb = cb
          return servicesMock
        })
        scope.$digest()
      })

      it('should load units by service and breakout', function () {
        expect(helper.getUnitsByServiceBreakout).toHaveBeenCalledWith(ctrl.selectedService, ctrl.breakoutType)
        expect(ctrl.units).toBe(units)
      })

      it('should load categories by service', function () {
        expect(helper.getCategories).toHaveBeenCalledWith(ctrl.selectedService)
        expect(ctrl.categories).toBe(categories)
      })

      it('should call _.find', function () {
        expect(_.find).toHaveBeenCalledWith($sessionStorage.userProfile.services, findCb)
      })

      it('should return sevice object', function () {
        expect(findCb({ serviceId: 5 })).toBe(true)
      })

      // it('should load peergroups by service', function () {
      //   expect(helper.getPeergroups).toHaveBeenCalledWith(ctrl.selectedService, servicesMock.sites, -1)
      //   expect(ctrl.peergroups).toBe(peergroups)
      // })
    })

    describe('selected timeframe changed', function () {
      var q1 = { id: 1 }
      var q2 = { id: 2 }
      var q3 = { id: 3 }
      var t2016 = {
        year: 2016,
        quarters: [q1, q2, q3]
      }
      var t2015 = {
        year: 2015,
        quarters: [q2, q3]
      }

      var loadedTimeframe = [t2016, t2015]
      const results = []

      var findCb
      beforeEach(function () {
        _.first.and.callFake(function (item, cb) {
          findCb = cb;
          return loadedTimeframe[0];
        });

        timeframesCb.forEach(function (cb) {
          const result = cb(loadedTimeframe)
          results.push(result)
        });
        scope.$digest()
      })

      it('should load start time frame year & quarter', function () {
        expect(ctrl.selectedTimeframeStart.year).toBe(t2016.year)
        expect(ctrl.selectedTimeframeStart.quarter).toBe(q1.id)
      })

      it('should load end time frame year & quarter', function () {
        expect(ctrl.selectedTimeframeEnd.year).toBe(t2016.year)
        expect(ctrl.selectedTimeframeEnd.quarter).toBe(q3.id)
      })
    })

    describe('selected categories changed', function () {
      var selectedCategories = []
      var selectedService = {}
      var breakoutType = ''

      beforeEach(function () {
        ctrl.categories = selectedCategories
        ctrl.selectedService = selectedService
        ctrl.breakoutType = breakoutType
        scope.$digest()
      })

      it('should load questions by categories', function () {
        expect(helper.getQuestions).toHaveBeenCalledWith(selectedCategories)
        expect(ctrl.questions).toBe(questions)
      })
      it('should call unselectQuestions after change categories', function () {
        expect(helper.unselectQuestions).toHaveBeenCalledWith(ctrl.questions, [])
      })
      it('should load questions by categories', function () {
        expect(helper.getQuestions).toHaveBeenCalledWith(selectedCategories)
        expect(ctrl.questions).toBe(questions)
      })
    })

    describe('selected questions changed', function () {
      var q1 = { id: 1, label: 'A', selected: false }
      var q2 = { id: 2, label: 'B', selected: true }
      var q3 = { id: 3, label: 'C', selected: false }
      var q4 = { id: 4, label: 'D', selected: true }
      beforeEach(function () {
        helper.getQuestions.and.returnValue([q1, q2])
        helper.removeDuplicateQuestions.and.returnValue([q1, q2])
        scope.$digest()
        ctrl.categories = [{}]
        helper.getQuestions.and.returnValue([q1, q2, q3, q4])
        helper.removeDuplicateQuestions.and.returnValue([q1, q2, q3, q4])
        scope.$digest()
      })
      it('should call unselectQuestions with the old result from questions', function () {
        expect(helper.unselectQuestions).toHaveBeenCalledWith([q1, q2, q3, q4], [q1, q2])
      })
    })

    describe('peergroups loaded', function () {
      var loadedPeergroups = [{}]

      beforeEach(function () {
        helper.getPeergroups.and.returnValue(loadedPeergroups)
        scope.$digest()
      })

      it('should select the first peergroup available', function () {
        expect(ctrl.selectedPeergroup).toBeUndefined()
      })
    })

    describe('when dateTypes load', function () {
      let dateType1 = { id: {} }
      let dateType2 = { id: {} }

      beforeEach(function () {
        dateTypesCb([dateType1, dateType2])
      })

      it('should select the first dateType available', function () {
        expect(ctrl.selectedDateType).toBe(dateType1.id)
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
            expect(ctrl.ready()).toBe(ready)
          })
        })
      }

      readySpec({
        units: true,
        categories: true,
        peergroups: true,
        timeframe: true
      }, true)

      readySpec({
        units: false,
        categories: true,
        peergroups: true,
        timeframe: true
      }, false)

      readySpec({
        units: true,
        categories: false,
        peergroups: true,
        timeframe: true
      }, false)

      readySpec({
        units: true,
        categories: true,
        peergroups: false,
        timeframe: true
      }, false)

      readySpec({
        units: true,
        categories: true,
        peergroups: true,
        timeframe: false
      }, false)

      readySpec({
        units: true,
        categories: undefined,
        peergroups: true,
        timeframe: true
      }, true)
    })

    describe('isEmpty(items)', function () {
      isEmptySpec(0, false, false)
      isEmptySpec(0, true, true)
      isEmptySpec(0, undefined, true)
      isEmptySpec(10, false, false)
      isEmptySpec(10, true, false)
      isEmptySpec(10, undefined, false)

      function isEmptySpec(length, resolved, expected) {
        describe('and there are ' + length + ' items and $resolved is ' +
          resolved, function () {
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

    describe('submit()', function () {
      describe('and form is invalid', function () {
        beforeEach(function () {
          scope.form = { $valid: false, $invalid: true }
        })

        it('should NOT submit selected values', function () {
          expect(helper.createExport.calls.any()).toBe(false)
        })
      })

      describe('and form is valid', function () {
        let modal, modalResult, exportPromise, selectedUnits, selectedQuestions,
          cancellation

        let callbacks = {
          modalResult: null,
          createExportThen: null,
          createExportFinally: null
        }

        beforeEach(function () {
          scope.form = { $valid: true, $invalid: false, $setPristine: spy() }
          modal = spyObj('modal', ['dismiss'])
          modalResult = spyObj('modalResult', ['then'])
          exportPromise = spyObj('exportPromise', ['then', 'finally'])

          $uibModal.open.and.returnValue(modal)
          modal.result = modalResult
          helper.createExport.and.callFake(function (_, cln) {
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
            component: 'pxDialog'
          })
        })

        it('should request export with selected options', function () {
          expect(helper.createExport).toHaveBeenCalledWith(objContaining({
            serviceId: ctrl.selectedService.id,
            timeframeStartYear: ctrl.selectedTimeframeStart.year,
            timeframeStartQuarterId: ctrl.selectedTimeframeStart.quarter,
            timeframeEndYear: ctrl.selectedTimeframeEnd.year,
            timeframeEndQuarterId: ctrl.selectedTimeframeEnd.quarter,
            units: selectedUnits,
            questionIds: selectedQuestions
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

        describe('when export completes successfully in IE', function () {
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
              expect(globalMessages.addMessage.calls.any()).toBe(false)
            })
          })

          describe('and error has occurred', function () {
            const errorMessage = {}

            beforeEach(function () {
              callbacks.createExportThen.error(errorMessage)
            })

            it('should display error message', function () {
              expect(globalMessages.addMessage)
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
            expect(scope.form.$setPristine).toHaveBeenCalledWith(true)
          })

          it('should set form as ready', function () {
            expect(ctrl.ready()).toBe(true)
          })

          it('the functions from help should be called with correct parameters', function () {
            expect(helper.getSelectedUnits).toHaveBeenCalledWith(ctrl.units)
            expect(helper.getAllSelectedQuestionFromFilteredIds).toHaveBeenCalledWith(ctrl.allQuestions, ctrl.questions)
            expect(helper.getCategoriesWithQuestionsSelected).toHaveBeenCalledWith(ctrl.categories)
          })
        })

        function setupSelectedValues() {
          ctrl.selectedService = { id: {} }
          ctrl.selectedPeergroup = { id: {} }
          ctrl.selectedTimeframeStart = { year: {}, quarter: {} }
          ctrl.selectedTimeframeEnd = { year: {}, quarter: {} }
          selectedUnits = {}
          selectedQuestions = {}
          helper.getSelectedUnits.and.returnValue(selectedUnits)
          helper.getAllSelectedQuestionFromFilteredIds.and.returnValue(selectedQuestions)
          helper.getCategoriesWithQuestionsSelected.and.returnValue(categories)
          ctrl.selectedDateType = {}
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
