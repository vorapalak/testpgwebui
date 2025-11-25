describe('engagementForm', function () {
  const spyObj = jasmine.createSpyObj
  let ctrl, $window, userProfile, benchmarkApi, unitsApi, $uibModal, globalMessagesService, engagementExportApi, categoryApi,
   nurserolesservice,unitSearchService, _

  beforeEach(module('export.engagement.form'))

  beforeEach(inject(function ($componentController) {
    $stateParams = {}
    $window = {history: spyObj('history', ['back'])}
    userProfile = {}
    unitsApi = spyObj('unitsApi', ['query'])
    categoryApi = spyObj('categoryApi', ['query'])
    benchmarkApi = spyObj('benchmarkApi', ['query'])
    engagementExportApi = spyObj('engagementExportApi', ['createExport'])
    nurserolesservice = spyObj('nurserolesservice', ['nurseRoleSelected'])
    _ = spyObj('_', ['sortBy', 'findWhere'])
    $uibModal = spyObj('$uibModal', ['open'])
    globalMessagesService = spyObj('globalMessages', ['addMessage'])
    unitSearchService = spyObj('unitSearchService', ['unitSearchService'])
    ctrl = $componentController('engagementForm', {
      $stateParams: $stateParams,
      $window: $window,
      _: _,
      userProfileService: userProfile,
      engagementUnitsApi: unitsApi,
      engagementBenchmarkApi: benchmarkApi,
      engagementCategoryApi: categoryApi,
      globalMessagesService: globalMessagesService,
      $uibModal: $uibModal,
      engagementExportApi: engagementExportApi,
      nurserolesservice: nurserolesservice,
      unitSearchService:unitSearchService
    })
  }))

  describe('$onInit ()', function () {
    let allunits, benchmarks, benchmarkCb, categories, moment

    beforeEach(function () {
      userProfile.clientId = {}
      allunits = spyResource()
      benchmarks = spyResource()
      categories = {}
      moment = jasmine.createSpyObj('moment', ['format'])
     

      unitsApi.query.and.returnValue(allunits)
      benchmarkApi.query.and.returnValue(benchmarks)
      categoryApi.query.and.returnValue(categories)

      benchmarks.$promise.then.and.callFake(function (cb) {
        benchmarkCb = cb
      })

      allunits.$promise.then.and.callFake(function(au) {
        allunitsau = au
      })

      ctrl.$onInit()
    })

    it('should load units', function () {
      expect(unitsApi.query).toHaveBeenCalled()
      expect(ctrl.allunits).toBe(allunits)
    })

    it('should load categories', function () {
      expect(categoryApi.query).toHaveBeenCalled()
      expect(ctrl.category).toBe(categories)
    })

    it('should load benchmarks', function () {
      expect(benchmarkApi.query).toHaveBeenCalled()
      expect(ctrl.benchmarks).toBe(benchmarks)
    })

    describe('when benchmarks load', function () {
      let benchmark1 = { id: 1, label: 'Nat\'l Nursing Excellence Apr Academic Avg 2016' }
      let benchmark2 = { id: 2, label: 'Nat\'l Nursing Excellence Apr Avg 2016' }
      let benchmark3 = { id: 3, label: 'Nat\'l Nursing Excellence Apr Behavioral Avg 2016' }
      let benchmark4 = { id: 4, label: 'Nat\'l Nursing Excellence Apr Clinic Avg 2016' }
      let benchmark5 = { id: 5, label: 'Nat\'l Nursing Excellence Apr Emergency Avg 2016' }
      let benchmark6 = { id: 6, label: 'Nat\'l Nursing Excellence Apr ICU Avg 2016' }
      let benchmark7 = { id: 7, label: 'Nat\'l Nursing Excellence Apr Med-Surg Avg 2016' }
      let benchmark8 = { id: 8, label: 'Nat\'l Nursing Excellence Apr Non-Teaching Avg 2016' }
      let benchmark9 = { id: 9, label: 'Nat\'l Nursing Excellence Apr Pediatrics Avg 2016' }
      let benchmark10 = { id: 10, label: 'Nat\'l Nursing Excellence Apr Surgery Avg 2016' }
      let benchmark11 = { id: 11, label: 'Nat\'l Nursing Excellence Jan Avg 2016' }
      let benchmark12 = { id: 12, label: 'Nat\'l Nursing Excellence Jul Avg 2020' }
      let benchmark13 = { id: 13, label: 'Nat\'l Nursing Excellence Jul Manager Avg 2016' }

      beforeEach(function () {
        _.findWhere.and.callFake(function (benchmarkList, benchmark) {
          return (benchmark.label === 'Nat\'l Nursing Excellence Jul Avg 2020') ? benchmark12 : null
        })

        benchmarkCb([benchmark1, benchmark2, benchmark3, benchmark4, benchmark5, benchmark6, benchmark7,
          benchmark8, benchmark9, benchmark10, benchmark11, benchmark12, benchmark13])
      })

      it('should select the first benchmark available', function () {
        expect(ctrl.selectedBenchmark).toBe(benchmark12)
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
        describe('and there are ' + length + ' items and $resolved is ' + resolved,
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

    function spyResource () {
      return {
        $promise: spyPromise()
      }
    }

    function spyPromise () {
      return spyObj('promise', ['then'])
    }
  })
})

