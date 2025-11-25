/* globals Blob */
describe('pxExportFormHelper', function () {
  const spyObj = jasmine.createSpyObj
  const objContaining = jasmine.objectContaining

  var helper
  var userProfileService
  var npsUnitApi
  var npsCategoryApi
  var peergroupApi
  var npsExportTimeframeApi
  var pxExportApi
  var timeFrameUtility

  beforeEach(module('pxExportForm.helper'))

  beforeEach(module(function ($provide) {
    userProfileService = { services: [] }
    npsUnitApi = spyObj('npsUnitApi', ['query'])
    npsCategoryApi = spyObj('npsCategpyApi', ['query'])
    peergroupApi = spyObj('peergroupApi', ['queryByCss'])
    npsExportTimeframeApi = spyObj('npsExportTimeframeApi', ['pxcustomtimeframequery']);
    pxExportApi = spyObj('pxExportApi', ['createExport'])

    timeFrameUtility = spyObj('timeFrameUtility', ['getQuarterYear'])
    timeFrameUtility.getQuarterYear.and.returnValue({})

    pxExportApi.errorTypes = {
      REQUEST_CANCELLED: 'REQUEST_CANCELLED',
      NO_DATA_AVAILABLE: 'NO_DATA_AVAILABLE',
      RESPONSE_ERROR: 'RESPONSE_ERROR'
    }

    $provide.value('userProfileService', userProfileService)
    $provide.value('npsUnitApi', npsUnitApi)
    $provide.value('npsCategoryApi', npsCategoryApi)
    $provide.value('peergroupApi', peergroupApi)
    $provide.value('npsExportTimeframeApi', npsExportTimeframeApi)
    $provide.value('pxExportApi', pxExportApi)
    $provide.value('timeFrameUtility', timeFrameUtility)
  }))

  beforeEach(inject(function ($injector) {
    helper = $injector.get('pxExportFormHelper')
  }))

  describe('getServices()', function () {
    var service1 = { serviceId: 1, serviceName: 'b' }
    var service2 = { serviceId: 2, serviceName: 'A' }

    beforeEach(function () {
      userProfileService.services = [service1, service2]
    })

    it('should return services ordered by label', function () {
      var services = helper.getServices()
      expect(services.length).toEqual(userProfileService.services.length)
      expect(services[0].id).toEqual(service2.serviceId)
      expect(services[0].label).toEqual(service2.serviceName)
      expect(services[1].id).toEqual(service1.serviceId)
      expect(services[1].label).toEqual(service1.serviceName)
    })
  })

  describe('getUnits(service)', function () {
    var accountId = 1000
    var service = { id: 100 }
    var unit1 = { id: 1, label: 'b' }
    var unit2 = { id: 2, label: 'A' }
    var allUnits = null
    var units = null

    beforeEach(function () {
      userProfileService.accountId = accountId
      allUnits = [unit1, unit2]

      npsUnitApi.query.and.callFake(function (params, cb) {
        cb(allUnits)
        return allUnits
      })

      units = helper.getUnits(service)
    })

    it('should call npsUnitApi with account and service', function () {
      expect(npsUnitApi.query).toHaveBeenCalledWith(
        objContaining({
          accountId: accountId,
          serviceId: service.id
        })
        , jasmine.any(Function)
      )
    })

    it('should return units ordered by label', function () {
      expect(units.length).toEqual(allUnits.length)
      expect(units[0]).toBe(unit2)
      expect(units[1]).toBe(unit1)
    })
  })

  describe('getCategories(service)', function () {
    var service = { id: 100 }
    var cat1 = { id: 1, label: 'b' }
    var cat2 = { id: 2, label: 'A' }
    var allCategories = null
    var categories = null

    beforeEach(function () {
      allCategories = [cat1, cat2]

      npsCategoryApi.query.and.callFake(function (params, cb) {
        cb(allCategories)
        return allCategories
      })

      categories = helper.getCategories(service)
    })

    it('should call npsCategoryApi with service', function () {
      expect(npsCategoryApi.query).toHaveBeenCalledWith(
        objContaining({
          serviceId: service.id
        })
        , jasmine.any(Function)
      )
    })

    it('should return categories ordered by label', function () {
      expect(categories.length).toEqual(allCategories.length)
      expect(categories[0]).toBe(cat2)
      expect(categories[1]).toBe(cat1)
    })
  })

  describe('removeDuplicateQuestions(categories)', function () {
    var q1 = { id: 1, label: 'C' }
    var q2 = { id: 2, label: 'B' }

    it('should remove repeat question by id', function () {
      var expectQuestions = [q2, q1]
      var questions = helper.removeDuplicateQuestions([q1, q2, q2, q1])
      expect(questions).toEqual(expectQuestions)
    })
  })

  describe('getQuestions(categories)', function () {
    var q1 = { id: 1, label: 'c' }
    var q2 = { id: 2, label: 'B' }
    var q3 = { id: 3, label: 'd' }
    var q4 = { id: 4, label: 'A' }
    var c1 = { id: 1, selected: true, questions: [q1, q2] }
    var c2 = { id: 2, selected: false, questions: [q3] }
    var c3 = { id: 3, selected: true, questions: [q4] }
    var categories = [c1, c2, c3]

    it('should return selected categories questions ordered by label'
      , function () {
        var questions = helper.getQuestions(categories)
        expect(questions.length)
          .toEqual(c1.questions.length + c3.questions.length)
        expect(questions[0]).toBe(q4)
        expect(questions[1]).toBe(q2)
        expect(questions[2]).toBe(q1)
      })
  })

  describe('removeDuplicateQuestions(categories)', function () {
    var q1 = { id: 1, label: 'C' }
    var q2 = { id: 2, label: 'B' }

    it('should remove repeat question by id', function () {
      var expectQuestions = [q2, q1]
      var questions = helper.removeDuplicateQuestions([q1, q2, q2, q1])
      expect(questions).toEqual(expectQuestions)
    })
  })

  describe('unselectQuestions(questions)', function () {
    var q1 = { id: 1, label: 'A', selected: false }
    var q2 = { id: 2, label: 'B', selected: true }
    var q3 = { id: 3, label: 'C', selected: false }
    var q4 = { id: 4, label: 'D', selected: true }

    var q1Selected = { id: 1, label: 'A', selected: true }
    var q4Selected = { id: 4, label: 'D', selected: true }

    var questions = [q1, q2, q3, q4]
    var questionsSelected = [q1Selected, q4Selected]

    it('should return unselect questions'
      , function () {
        helper.unselectQuestions(questions, [])
        expect(questions[0].selected).toBe(false)
        expect(questions[1].selected).toBe(false)
        expect(questions[2].selected).toBe(false)
        expect(questions[3].selected).toBe(false)
      })

    it('should return selected questions'
      , function () {
        helper.unselectQuestions(questions, questionsSelected)
        expect(questions[0].selected).toBe(true)
        expect(questions[1].selected).toBe(false)
        expect(questions[2].selected).toBe(false)
        expect(questions[3].selected).toBe(true)
      })
  })

  describe('getPeergroups(service)', function () {
    var service = { id: 100 }
    var cssIds = []
    var p1 = { id: 1, label: 'b' }
    var p2 = { id: 2, label: 'A' }
    var allPeergroups = null
    var peergroups = null

    beforeEach(function () {
      allPeergroups = [p1, p2]

      peergroupApi.queryByCss.and.callFake(function (params, cb) {
        cb(allPeergroups)
        return allPeergroups
      })

      peergroups = helper.getPeergroups(service, cssIds, -1)
    })

    it('should call peergroupApi with service', function () {
      expect(peergroupApi.queryByCss).toHaveBeenCalledWith(
        objContaining({
          serviceId: service.id,
          CssIds: cssIds
        })
        , jasmine.any(Function)
      )
    })

    it('should return peer groups ordered by label', function () {
      expect(peergroups.length).toEqual(allPeergroups.length)
      expect(peergroups[0]).toBe(p2)
      expect(peergroups[1]).toBe(p1)
    })
  })

  describe('getAllSelectedQuestionFromFilteredIds', function () {
    var q1 = { id: 1, label: 'c', selected: true }
    var q2 = { id: 2, label: 'B', selected: true }
    var q3 = { id: 3, label: 'd', selected: true }
    var q4 = { id: 4, label: 'A', selected: true }
    var allQuestions = [q1, q2, q2, q3, q4]
    var filteredQuestions = [q2]
    var expected = [q2.id, q2.id]
    var result
    beforeEach(function () {
      result = helper.getAllSelectedQuestionFromFilteredIds(allQuestions, filteredQuestions)
    })
    it('should get all questions inside questions that contains on filteredQuestions', function () {
      expect(result).toEqual(expected)
    })
  })

  describe('getAllSelectedQuestionFromFilteredIds', function () {
    var q1 = { id: 1, label: 'c', selected: true }
    var q2 = { id: 2, label: 'B', selected: true }
    var q3 = { id: 3, label: 'd', selected: true }
    var q4 = { id: 4, label: 'A', selected: true }
    var c1 = { id: 1, selected: true, questions: [q1, q2] }
    var c2 = { id: 2, selected: false, questions: [q3] }
    var c3 = { id: 3, selected: true, questions: [q4] }
    var result
    var expected = [
      { id: 1, questionsId: [1, 2] },
      { id: 3, questionsId: [4] }
    ]
    beforeEach(function () {
      result = helper.getCategoriesWithQuestionsSelected([c1, c2, c3])
    })
    it('should get categories and questions selected', function () {
      expect(result).toEqual(expected)
    })
  })

  describe('getAllSelectedQuestionFromFilteredIds', function () {
    var q1 = { id: 1, label: 'c', selected: true }
    var q2 = { id: 2, label: 'B', selected: true }
    var q3 = { id: 3, label: 'd', selected: true }
    var q4 = { id: 4, label: 'A', selected: true }
    var allQuestions = [q1, q2, q2, q3, q4]
    var filteredQuestions = [q2]
    var expected = [q2.id, q2.id]
    var result
    beforeEach(function () {
      result = helper.getAllSelectedQuestionFromFilteredIds(allQuestions, filteredQuestions)
    })
    it('should get all questions inside questions that contains on filteredQuestions', function () {
      expect(result).toEqual(expected)
    })
  })

  describe('getAllSelectedQuestionFromFilteredIds', function () {
    var q1 = { id: 1, label: 'c', selected: true }
    var q2 = { id: 2, label: 'B', selected: true }
    var q3 = { id: 3, label: 'd', selected: true }
    var q4 = { id: 4, label: 'A', selected: true }
    var c1 = { id: 1, selected: true, questions: [q1, q2] }
    var c2 = { id: 2, selected: false, questions: [q3] }
    var c3 = { id: 3, selected: true, questions: [q4] }
    var result
    var expected = [
      { id: 1, questionsId: [1, 2] },
      { id: 3, questionsId: [4] }
    ]
    beforeEach(function () {
      result = helper.getCategoriesWithQuestionsSelected([c1, c2, c3])
    })
    it('should get categories and questions selected', function () {
      expect(result).toEqual(expected)
    })
  })

  describe('getTimeframe()', function () {
    var q1 = { id: 1 }
    var q2 = { id: 2 }
    var t1 = { year: 2015, quarters: [q2, q1] }
    var t2 = { year: 2016, quarters: [q1, q2] }
    var allTimeframe = null
    var timeframeCbs = []

    var timeframe;
    beforeEach(function () {
      allTimeframe = [t1, t2]

      timeframe = spyObj('timeframe', ['then']);
      timeframe.then.and.callFake(function (cb) {
        timeframeCbs.push(cb);
        return timeframe.$promise;
      })
      npsExportTimeframeApi.pxcustomtimeframequery.and.returnValue(timeframe);

      timeframe = helper.getPxCustomTimeframe();
      timeframeCbs = helper.sortTimeFrame(allTimeframe);
    })

    it('should call npsExportTimeframeApi', function () {
      expect(npsExportTimeframeApi.pxcustomtimeframequery).toHaveBeenCalled()
    })

    it('should return timeframe ordered by year descending', function () {
      expect(timeframeCbs.length).toEqual(allTimeframe.length)
      expect(timeframeCbs[0]).toBe(t2)
      expect(timeframeCbs[1]).toBe(t1)
    })

    it('should return timeframe quarters ordered by quarter', function () {
      expect(timeframeCbs[0].quarters.length).toEqual(t2.quarters.length)
      expect(timeframeCbs[0].quarters[0]).toBe(q1)
      expect(timeframeCbs[0].quarters[1]).toBe(q2)
      expect(timeframeCbs[1].quarters.length).toEqual(t1.quarters.length)
      expect(timeframeCbs[1].quarters[0]).toBe(q1)
      expect(timeframeCbs[1].quarters[1]).toBe(q2)
    })
  })

  describe('getSelectedIds(items)', function () {
    var selectedId1 = 1001
    var selectedId2 = 2001
    var items = [
      { id: 1, selected: false },
      { id: selectedId1, selected: true },
      { id: 2, selected: false },
      { id: selectedId2, selected: true }
    ]
    var result

    beforeEach(function () {
      result = helper.getSelectedIds(items)
    })

    it('should return only Ids that of selected items', function () {
      expect(result.length).toBe(2)
      expect(result).toContain(selectedId1)
      expect(result).toContain(selectedId2)
    })
  })

  describe('getSelectedUntis(units)', function () {
    var selectedUnit1 = { unitId: 1000, cssId: 9000 }
    var selectedUnit2 = { unitId: 1001, cssId: 9001 }
    var result = {}
    var units = [
      { id: selectedUnit1.unitId, cssId: selectedUnit1.cssId, selected: true },
      { id: 2000, cssId: 8000, selected: false },
      { id: selectedUnit2.unitId, cssId: selectedUnit2.cssId, selected: true },
      { id: 2001, cssId: 8001, selected: false }
    ]

    beforeEach(function () {
      result = helper.getSelectedUnits(units)
    })

    it('should return units ({unitId, cssId}) that where selected', function () {
      expect(result.length).toBe(2)
      expect(result).toContain(selectedUnit1)
      expect(result).toContain(selectedUnit2)
    })
  })

  describe('createExport(data)', function () {
    const data = { prop: {} }
    const cancellation = {}
    let exportPromise, exportSuccessCb, exportErrorCb

    beforeEach(function () {
      userProfileService.accountId = {}
      exportPromise = spyObj('exportPromise', ['then'])

      exportPromise.then.and.callFake(function (success, error) {
        exportSuccessCb = success
        exportErrorCb = error
      })

      pxExportApi.createExport.and.returnValue(exportPromise)

      helper.createExport(data, cancellation)
    })

    it('should call export api', function () {
      expect(pxExportApi.createExport).toHaveBeenCalledWith(objContaining({
        prop: data.prop,
        accountId: userProfileService.accountId
      }), cancellation)
    })

    describe('when export fails', function () {
      let result

      describe('and error type is REQUEST_CANCELLED', function () {
        beforeEach(function () {
          result = exportErrorCb({ type: pxExportApi.errorTypes.REQUEST_CANCELLED })
        })

        it('should return a null rejection', function () {
          expect(result.$$state.status).toBe(2)
          result.then(null, function (val) {
            expect(val).toBe(null)
          })
        })
      })

      describe('and there are no message for error type', function () {
        it('should throw an error', function () {
          expect(function () {
            exportErrorCb({ type: 'SOME_NEW_ERROR' })
          })
            .toThrow()
        })
      })

      errorMessageScenario('NO_DATA_AVAILABLE')
      errorMessageScenario('RESPONSE_ERROR')

      function errorMessageScenario(errorType) {
        describe('and error type is ' + errorType, function () {
          beforeEach(function () {
            result = exportErrorCb({ type: errorType })
          })

          it('should reject with error message', function () {
            result.then(null, function (value) {
              expect(value).toEqual(jasmine.any('string'))
            })
          })
        })
      }
    })
  })
})