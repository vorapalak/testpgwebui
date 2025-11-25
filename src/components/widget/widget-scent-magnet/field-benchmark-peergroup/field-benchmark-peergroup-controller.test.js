describe('field-benchmark-peergroup-controller', function () {
  var scopeProvider, controller, npsWidgetTypeId, benchmarks, fieldVm, callBack
  var spyObj = jasmine.createSpyObj
  var rootScope = spyObj('rootScope', ['$broadcast'])
  var benchmarkPeergroupService = { resetSelection: jasmine.createSpy() }
  var peergroupApi = jasmine.createSpyObj('peergroupApi', ['queryByCss'])
  var naturalSort = jasmine.createSpy()
  var serviceSelectionService = { serviceSelected: { id: undefined } }
  var nurseSatisfactionUnitPerfScentService = { nsatUnitPerfScentWidgetObjectPrepared: {} }
  var nurseSatisfactionRadialScentService = { nsatRadialScentWidgetObjectPrepared: {} }
  var nsciUnitPerfScentService = { nsciUnitPerfScentWidgetObjectPrepared: {} }
  var nsciRadialScentService = { nsciRadialScentWidgetObjectPrepared: {} }
  var nsatEngagementRadialScentService = { nsatEngagementRadialScentWidgetObjectPrepared: {} }
  var nsatEngagementUnitPerfScentService = { nsatEngagementUnitPerfScentWidgetObjectPrepared: {} }
  var q = jasmine.createSpy()
  var onReset = jasmine.createSpy()

  beforeEach(module('fieldBenchmarkPeergroupModule.controller'))
  beforeEach(inject(function ($controller, $rootScope) {
    controller = $controller
    scopeProvider = $rootScope.$new()
    setController()
    q.and.callFake(function (callApi) {
      callApi(jasmine.createSpy())
    })
    peergroupApi.queryByCss.and.returnValue({
      $promise: {
        then: function (cb) {
          callBack = cb
        }
      }
    })
  }))
  it('service selection changed calls resetSelection with serviceId', function () {
    benchmarkPeergroupService.benchmarkList = benchmarks
    scopeProvider.$broadcast('magnet-service-selection-changed', serviceSelectionService)
    expect(benchmarkPeergroupService.resetSelection).toHaveBeenCalled()
  })

  it('service selection changed calls resetSelection with null serviceId', function () {
    serviceSelectionService.serviceSelected = null
    benchmarkPeergroupService.benchmarkList = benchmarks
    scopeProvider.$broadcast('magnet-service-selection-changed', serviceSelectionService)
    expect(benchmarkPeergroupService.resetSelection).toHaveBeenCalled()
  })

  describe('setBenchmark', function () {
    var compareBenchmarkList = [
      { id: 1, name: 'Northwest Region' },
      { id: 2, name: 'Southwest Region' },
      { id: 3, name: 'East Region' }
    ]
    var compareBenchmark = { id: 1, name: 'Northwest Region' }

    beforeEach(function () {
      fieldVm.npsWidgetTypeId = 6
      fieldVm.benchmarkSelected = compareBenchmark
      fieldVm.benchmarkPeergroup = compareBenchmarkList
    })

    it('should set benchmarkPeergroupService attributes', function () {
      fieldVm.setBenchmark()
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkList).toEqual(compareBenchmarkList)
      expect(benchmarkPeergroupService.widgetTypeId).toBe(6)
    })
  })

  describe('resetFieldBenchmark', function () {
    var compareBenchmark = { id: 1, name: 'Sacred Heart NW' }

    it('should set benchmarkSelected on nsat-unit-perf-scent-reset', function () {
      nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected = compareBenchmark
      nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsat-unit-perf-scent-reset', nurseSatisfactionUnitPerfScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })

    it('should set benchmarkSelected on nsat-radial-scent-reset', function () {
      nurseSatisfactionRadialScentService.prevBenchmarkSelected = compareBenchmark
      nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsat-radial-scent-reset', nurseSatisfactionRadialScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })

    it('should set benchmarkSelected on nsci-unit-perf-scent-reset', function () {
      nsciUnitPerfScentService.prevBenchmarkSelected = compareBenchmark
      nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsci-unit-perf-scent-reset', nsciUnitPerfScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })

    it('should set benchmarkSelected on nsci-radial-scent-reset', function () {
      nsciRadialScentService.prevBenchmarkSelected = compareBenchmark
      nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsci-radial-scent-reset', nsciRadialScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })

    it('should set benchmarkSelected on nsat-engagement-radial-scent-reset', function () {
      nsatEngagementRadialScentService.prevBenchmarkSelected = compareBenchmark
      nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsat-engagement-radial-scent-reset', nsatEngagementRadialScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })

    it('should set benchmarkSelected on nsat-engagement-unit-perf-scent-reset', function () {
      nsatEngagementUnitPerfScentService.prevBenchmarkSelected = compareBenchmark
      nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId = 4
      fieldVm.npsWidgetTypeId = 4
      scopeProvider.$broadcast('nsat-engagement-unit-perf-scent-reset', nsatEngagementUnitPerfScentService)
      expect(fieldVm.benchmarkSelected).toEqual(compareBenchmark)
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(compareBenchmark)
    })
  })

  describe('setDefaultBenchmark', function () {
    beforeEach(function () {
      benchmarks = [
        { name: 'Nat\'l Nursing Excellence Apr Academic Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Behavioral Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Clinic Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Emergency Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr ICU Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Med-Surg Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Non-Teaching Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Pediatrics Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Surgery Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Jan Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Jul Avg 2020' },
        { name: 'Nat\'l Nursing Excellence Jul Manager Avg 2016' },
        { name: 'All U.S. Facilites' },
        { name: 'All Press Ganey Clients' }
      ]
    })
    // it('should set to default benchmark for widgetTypeId - 6', function () {
    //   npsWidgetTypeId = '6'
    //   setController()
    //   expect(fieldVm.benchmarkSelected).toEqual({ name: 'All Hospitals' })
    // })

    it('should set to default benchmark for widgetTypeId - 12', function () {
      npsWidgetTypeId = '12'
      setController()
      expect(fieldVm.benchmarkSelected).toEqual({ name: 'Nat\'l Nursing Excellence Jul Avg 2020' })
    })

    it('should set to default benchmark for widgetTypeId - 8', function () {
      npsWidgetTypeId = '8'
      setController()
      expect(fieldVm.benchmarkSelected).toEqual({ name: 'All U.S. Facilites' })
    })
  })

  describe('setDefaultBenchmark with missing Default', function () {
    beforeEach(function () {
      benchmarks = [
        { name: 'All U.S. Facilites' },
        { name: 'Nat\'l Nursing Excellence Apr Avg 2016' }
      ]
    })

    it('benchmarkSelected should not be undefined for widgetTypeId - 6', function () {
      npsWidgetTypeId = '6'
      setController()
      expect(fieldVm.benchmarkSelected).toBeDefined()
    })

    it('benchmarkSelected should be defined when widgetDetail.benchmarks is undefined', function () {
      npsWidgetTypeId = '-1'
      setController()
      expect(fieldVm.benchmarkSelected).toBeDefined()
    })
  })

  describe('should set default benchmark when benchmark is empty', function () {
    var defaultBenchMark = { id: -1, name: 'default benchmark' }
    beforeEach(function () {
      fieldVm.widgetDetail.benchmarks = [defaultBenchMark]
      setController([defaultBenchMark])
      q.and.callFake(function (callApi) {
        callApi(jasmine.createSpy())
      })
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (cb) {
            cb([])
          }
        }
      })
    })
    it('should set default benchmark for benchmarkPeergroupService and fieldVm', function () {
      expect(benchmarkPeergroupService.benchmarkList).toEqual([defaultBenchMark])
      expect(fieldVm.widgetDetail.benchmarks).toEqual([defaultBenchMark])
    })
  })

  describe('pxUnitPerfWidget', function () {
    it('should always set a selected benchmark', function () {
      q.and.callFake(function (callApi) {
        callApi(jasmine.createSpy())
      })
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (cb) {
            cb([])
          }
        }
      })
      serviceSelectionService.serviceSelected = { id: 3 }
      npsWidgetTypeId = '6'
      setController([{ name: 'Some Peer Group' }, { name: 'Another Peer Group' }])
      expect(fieldVm.benchmarkSelected).toBeDefined()
    })
  })

  describe('when service is reset for nps px unit perf', function () {
    var pxUnitPerfScentService = { pxUnitPerfScentWidgetObjectPrepared: { widgetTypeId: 6 } }
    var previousBenchmark = { id: 1, name: 'custom benchmark' }
    var benchmarks = [{ id: 1, name: 'benchmark 1' }, { id: 2, name: 'benchmark 2' }]
    var expectedBenchmarks = benchmarks
    expectedBenchmarks.unshift(previousBenchmark)
    beforeEach(function () {
      setController()
      fieldVm.benchmarkPeergroup = benchmarks
      fieldVm.npsWidgetTypeId = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId
      pxUnitPerfScentService.prevServiceSelected = { id: 222 }
      pxUnitPerfScentService.prevBenchmarkSelected = previousBenchmark
      q.and.returnValue({
        then: jasmine.createSpy().and.callFake(function (customResetFieldBenchmark) {
          customResetFieldBenchmark()
        })
      })
      scopeProvider.$broadcast('px-unit-perf-scent-reset', pxUnitPerfScentService)
    })
    it('the fieldVm.benchmarkPeergroup should be populate with previousBenchmark', function () {
      expect(fieldVm.benchmarkPeergroup).toEqual(expectedBenchmarks)
    })
    it('the fieldVm.benchmarkSelected should be set with previousBenchmark', function () {
      expect(fieldVm.benchmarkSelected).toEqual(previousBenchmark)
    })
    it('the benchmarkPeergroupService.benchmarkSelected should be set with fieldVm.benchmarkSelected', function () {
      expect(benchmarkPeergroupService.benchmarkSelected).toEqual(fieldVm.benchmarkSelected)
    })
  })

  describe('magnet service selection change', function () {
    var data = [{id: 1, label: 'All PG'}]
    var compareData = [{id: 1, name: 'All PG'}]

    it('should set benchmark lists for widgetDetail and benchmarkPeergroupService', function () {
      benchmarks = data
      setController()
      fieldVm.benchmarkPeergroup = benchmarks

      serviceSelectionService.serviceSelected = {id: 3}
      q.and.callFake(function (callApi) {
        callApi(jasmine.createSpy())
      })
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (cb) {
            callBack = cb
          }
        }
      })

      scopeProvider.$broadcast('px-unit-perf-service-selection-changed', serviceSelectionService)
      scopeProvider.$broadcast('px-radial-service-selection-changed', serviceSelectionService)

      naturalSort.and.callFake(function (cb) {
        cb()
        return data
      })
      callBack(data)
      expect(naturalSort).toHaveBeenCalled()
      expect(benchmarkPeergroupService.benchmarkList).toEqual(compareData)
      expect(fieldVm.widgetDetail.benchmarks).toEqual(compareData)
    })
  })

  function setController (benchmarkDefault) {
    var data = [
        { name: 'Nat\'l Nursing Excellence Apr Academic Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Behavioral Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Clinic Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Emergency Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr ICU Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Med-Surg Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Non-Teaching Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Pediatrics Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Apr Surgery Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Jan Avg 2016' },
        { name: 'Nat\'l Nursing Excellence Jul Avg 2020' },
        { name: 'Nat\'l Nursing Excellence Jul Manager Avg 2016' },
        { name: 'All U.S. Facilites' },
        { name: 'All Press Ganey Clients' }
    ]

    benchmarks = benchmarkDefault || data

    fieldVm = controller('fieldBenchmarkPeergroupController', {
      '$rootScope': rootScope,
      '$scope': scopeProvider,
      '$sessionStorage': {},
      'siteService': { getSitesWithPermission: jasmine.createSpy },
      'peergroupApi': peergroupApi,
      'naturalSort': naturalSort,
      'nsatEngagementUnitPerfScentService': nsatEngagementUnitPerfScentService,
      'nurseSatisfactionUnitPerfScentService': nurseSatisfactionUnitPerfScentService,
      'nurseSatisfactionRadialScentService': nurseSatisfactionRadialScentService,
      'nsciUnitPerfScentService': nsciUnitPerfScentService,
      'nsatEngagementRadialScentService': nsatEngagementRadialScentService,
      'benchmarkPeergroupService': benchmarkPeergroupService,
      'serviceSelectionService': serviceSelectionService,
      '$q': q
    },
      {
        widgetDetail: {
          benchmarks: benchmarks
        },
        npsWidgetTypeId: npsWidgetTypeId,
        benchmarkSelected: undefined,
        onChange: jasmine.createSpy('onChange'),
        onReset: onReset
      }
    )
  }
})
