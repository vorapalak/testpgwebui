describe('magnetSoiFooterController', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy
  var soiFooterVm, controller, scopeProvider
  var magnetSoiFooterService = {
    resetSelection: spy()
  }
  var nsatEngagementRadialScentService = {
    nsatEngagementRadialScentWidgetObjectPrepared: {}
  }
  var rootScope = spyObj('rootScope', ['$broadcast'])
  var scope = spyObj('scope', ['$on', '$emit'])
  var pxUnitPerfScentService = {
    pxUnitPerfScentWidgetObjectPrepared: {}
  }
  var nsciUnitPerfScentService = {
    nsciUnitPerfScentWidgetObjectPrepared: {}
  }
  var nurseSatisfactionRadialScentService = {
    nsatRadialScentWidgetObjectPrepared: {}
  }
  var categorySurveyItemService = {}
  var pxRadialScentService = {
    pxRadialScentWidgetObjectPrepared: {
      timeStart: {
        year: 2016, quarter: 1
      },
      timeEnd: {
        year: 2018, quarter: 4
      }
    },
    defaultTimeStart: {year: 2016, quarter: 1},
    defaultTimeEnd: {year: 2018, quarter: 4}
  }
  var nsciRadialScentService = {
    nsciRadialScentWidgetObjectPrepared: {
      timeStart: {
        year: 2019, quarter: 2
      },
      timeEnd: {
        year: 2021, quarter: 2
      }
    }
  }
  var nurseSatisfactionUnitPerfScentService = {
    nsatUnitPerfScentWidgetObjectPrepared: {}
  }
  var nsatEngagementUnitPerfScentService = {
    nsatEngagementUnitPerfScentWidgetObjectPrepared: {}
  }
  var unitService = {}
  var unitTypeUnitService = {}
  const WIDGET_TYPE = {
    'SURVEY_ITEM_TREAD': 1,
    'SURVEY_ITEM_COMPARISON': 2,
    'SCORE_TILE': 3,
    'BREAKOUT_COMPARISION': 4,
    'SUMMARY_DATA_TABLE': 5,
    'PX_UNIT_PERFORMANCE': 6,
    'PX_RADIALS': 7,
    'NSCI_UNIT_PERFORMANCE': 8,
    'NSCI_RADIALS': 9,
    'NURSE_SAT_UNIT_PERFORMANCE': 10,
    'NURSE_SAT_RADIALS': 11,
    'NURSE_SAT_ENG_UNIT_PERFORMANCE': 12,
    'NURSE_SAT_ENG_RADIALS': 13
  }

  var multiservicewindowservice = {
    ResetToPreviousSelections: spy()
  }

  beforeEach(module('magnetSoiFooterModule.controller'))
  beforeEach(inject(function ($controller, $rootScope) {
    controller = $controller
    scopeProvider = $rootScope.$new()
    setController()
    soiFooterVm.confirm(WIDGET_TYPE.PX_UNIT_PERFORMANCE)
  }))

  describe('disableEnabledButtons', function () {
    describe('when npsWidgetTypeId is not equal soiFooterVm npsWidgetTypeId', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.PX_UNIT_PERFORMANCE)
        soiFooterVm.disableEnabledButtons(WIDGET_TYPE.NURSE_SAT_RADIALS)
      })
      it('the confirmState and cancelState should be not true', function () {
        expect(soiFooterVm.confirmState).not.toBe(true)
        expect(soiFooterVm.cancelState).not.toBe(true)
      })
    })
    describe('when npsWidgetTypeId is equal soiFooterVm npsWidgetTypeId', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.PX_UNIT_PERFORMANCE)
        soiFooterVm.disableEnabledButtons(WIDGET_TYPE.PX_UNIT_PERFORMANCE)
      })
      it('the confirmState and cancelState should be true', function () {
        expect(soiFooterVm.confirmState).toBe(true)
        expect(soiFooterVm.cancelState).toBe(true)
      })
    })
  })
  describe('hideScent()', function () {
    describe('when nsci timeframe greater than 8 quarters', function () {
      beforeEach(function () {
        soiFooterVm.hideScent(WIDGET_TYPE.NSCI_RADIALS)
      })
      it('the scope $emit should not be called', function () {
        expect(scope.$emit).not.toHaveBeenCalledWith('close-SOI', {setvalue: false})
      })
    })
    describe('when px timeframe valid', function () {
      beforeEach(function () {
        soiFooterVm.hideScent(WIDGET_TYPE.PX_RADIALS)
      })
      it('the scope $emit should be called', function () {
        expect(scope.$emit).toHaveBeenCalledWith('close-SOI', {setvalue: false})
      })
    })
  })
  describe('setConfirmCancelButtons', function () {
    describe('when npsWidgetTypeId is equal soiFooterVm npsWidgetTypeId', function () {
      beforeEach(function () {
        magnetSoiFooterService.cancel = false
        magnetSoiFooterService.submit = false
        setController(WIDGET_TYPE.PX_UNIT_PERFORMANCE, true)
        scopeProvider.$broadcast('magnet-footer-service-changed', WIDGET_TYPE.PX_UNIT_PERFORMANCE)
      })
      it('the confirmState inverse magnetSoiFooterService', function () {
        expect(soiFooterVm.confirmState).toBe(!magnetSoiFooterService.submit)
        expect(soiFooterVm.cancelState).toBe(!magnetSoiFooterService.cancel)
      })
    })
    describe('when npsWidgetTypeId is different soiFooterVm npsWidgetTypeId', function () {
      beforeEach(function () {
        magnetSoiFooterService.cancel = false
        magnetSoiFooterService.submit = false
        setController(WIDGET_TYPE.PX_UNIT_PERFORMANCE, true)
        scopeProvider.$broadcast('magnet-footer-service-changed', WIDGET_TYPE.NURSE_SAT_RADIALS)
      })
      it('the confirmState not to be defined', function () {
        expect(soiFooterVm.confirmState).toBe(magnetSoiFooterService.submit)
        expect(soiFooterVm.cancelState).toBe(magnetSoiFooterService.submit)
      })
    })
  })
  describe('Initialize Controller with sendWidgetPxUnitPerformance', function () {
    it('should be the same as of the service', function () {
      expect(soiFooterVm.magnetSoiFooterService).toBe(magnetSoiFooterService)
    })
    it('should call the resetSelection', function () {
      expect(magnetSoiFooterService.resetSelection).toHaveBeenCalled()
    })
    it('should call sendWidgetPxUnitPerformance', function () {
      expect(pxUnitPerfScentService.prevServiceSelected).toEqual(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service)
      expect(pxUnitPerfScentService.prevCategoryList).toEqual(categorySurveyItemService.categoryList)
      expect(pxUnitPerfScentService.prevCategorySelected).toEqual(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category)
      expect(pxUnitPerfScentService.prevSurveyItemSelected).toEqual(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem)
      expect(pxUnitPerfScentService.prevUnitList).toEqual(unitService.unitList)
      expect(pxUnitPerfScentService.prevUnitSelected).toEqual(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units)
    })
    it('rootscope broadcast should be called', function () {
      expect(rootScope.$broadcast).toHaveBeenCalledWith('px-unit-perf-scent-widget-object-changed', pxUnitPerfScentService)
    })
    describe('sendWidgetNurseSatEngRadials()', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NURSE_SAT_ENG_RADIALS)
      })
      it('should set nsatEngagementRadialScentService', function () {
        expect(nsatEngagementRadialScentService.prevBenchmarkSelected).toEqual(nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark)
      })
      it('rootscope broadcast should be called', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-engagement-radial-scent-widget-object-changed', nsatEngagementRadialScentService)
      })
    })
    describe('sendWidgetNsciUnitPerformance', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NSCI_UNIT_PERFORMANCE)
      })
      it('should set the values for NSCI Unit Performance', function () {
        expect(nsciUnitPerfScentService.prevMetricSelected).toEqual(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.metric)
        expect(nsciUnitPerfScentService.prevBenchmarkSelected).toEqual(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.benchmark)
        expect(nsciUnitPerfScentService.prevMeasureSelected).toEqual(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.measure)
        expect(nsciUnitPerfScentService.prevUnitTypeSelected).toEqual(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.unitType)
        expect(nsciUnitPerfScentService.prevUnitList).toEqual(unitTypeUnitService.unitList)
        expect(nsciUnitPerfScentService.prevUnitSelected).toEqual(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.units)
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsci-unit-perf-scent-widget-object-changed', nsciUnitPerfScentService)
      })
    })
    describe('sendWidgetPxRadials', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.PX_RADIALS)
      })
      it('should set values for px Radial Scent Service', function () {
        expect(pxRadialScentService.prevBenchmarkSelected).toBe(pxRadialScentService.pxRadialScentWidgetObjectPrepared.benchmark)
        expect(pxRadialScentService.prevServiceSelected).toBe(pxRadialScentService.pxRadialScentWidgetObjectPrepared.service)
      })
      it('should set previous timeframe start to default timeframe start', function () {
        expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart).toEqual(pxRadialScentService.defaultTimeStart)
      })
      it('should set previous timeframe end to default timeframe end', function () {
        expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd).toEqual(pxRadialScentService.defaultTimeEnd)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('px-radial-scent-widget-object-changed', pxRadialScentService)
      })
    })
    describe('sendWidgetNurseRadials', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NSCI_RADIALS)
      })
      it('Should be setting the values for nsci Radial Scent Service', function () {
        expect(nsciRadialScentService.prevMetricSelected).toEqual(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.metric)
        expect(nsciRadialScentService.prevBenchmarkSelected).toEqual(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.benchmark)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsci-radial-scent-widget-object-changed', nsciRadialScentService)
      })
    })
    describe('sendWidgetNurseSatUnitPerformance', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NURSE_SAT_UNIT_PERFORMANCE)
      })
      it('should set the values for Nurse Sat Unit Performance', function () {
        expect(nurseSatisfactionUnitPerfScentService.prevMetricSelected).toEqual(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.metric)
        expect(nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected).toEqual(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.benchmark)
        expect(nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected).toEqual(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.categories)
        expect(nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected).toEqual(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.unitType)
        expect(nurseSatisfactionUnitPerfScentService.prevUnitList).toEqual(unitTypeUnitService.unitList)
        expect(nurseSatisfactionUnitPerfScentService.prevUnitSelected).toEqual(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.units)
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-unit-perf-scent-widget-object-changed', nurseSatisfactionUnitPerfScentService)
      })
    })
    describe('sendWidgetNurseSatRadials', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NURSE_SAT_RADIALS)
      })
      it('should set the Nurse Satisfaction Radial values', function () {
        expect(nurseSatisfactionRadialScentService.prevMetricSelected).toEqual(nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric)
        expect(nurseSatisfactionRadialScentService.prevBenchmarkSelected).toEqual(nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.benchmark)
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-radial-scent-widget-object-changed', nurseSatisfactionRadialScentService)
      })
    })
    describe('sendWidgetNurseSatEngUnitPerformance', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NURSE_SAT_ENG_UNIT_PERFORMANCE)
      })
      it('should set the values for Nurse Sat Eng Unit Performance', function () {
        expect(nsatEngagementUnitPerfScentService.prevBenchmarkSelected).toEqual(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark)
        expect(nsatEngagementUnitPerfScentService.prevAnccCategorySelected).toEqual(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.categories)
        expect(nsatEngagementUnitPerfScentService.prevUnitSelected).toEqual(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.units)
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-engagement-unit-perf-scent-widget-object-changed', nsatEngagementUnitPerfScentService)
      })
    })
    describe('sendWidgetNurseSatEngRadials', function () {
      beforeEach(function () {
        setController(WIDGET_TYPE.NURSE_SAT_ENG_RADIALS)
      })
      it('should set the values for Nurse Sat Eng Radials', function () {
        expect(nsatEngagementRadialScentService.prevBenchmarkSelected).toEqual(nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark)
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-engagement-radial-scent-widget-object-changed', nsatEngagementRadialScentService)
      })
    })
    describe('cancel => setPrevPxUnitPerformance', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.PX_UNIT_PERFORMANCE)
      })
      it('should set PX Unit Performance to previous state', function () {
        expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service).toEqual(pxUnitPerfScentService.prevServiceSelected)
        expect(categorySurveyItemService.categoryList).toEqual(pxUnitPerfScentService.prevCategoryList)
        expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category).toEqual(pxUnitPerfScentService.prevCategorySelected)
        expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem).toEqual(pxUnitPerfScentService.prevSurveyItemSelected)
        expect(unitService.unitList).toEqual(pxUnitPerfScentService.prevUnitList)
        expect(pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units).toEqual(pxUnitPerfScentService.prevUnitSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast.calls.mostRecent().args[0]).toBe('px-unit-perf-scent-reset')
      })
    })
    describe('cancel => setPrevNsciUnitPerformance', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NSCI_UNIT_PERFORMANCE)
      })
      it('should set NSCI Unit Performance to previous state', function () {
        expect(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.metric).toEqual(nsciUnitPerfScentService.prevMetricSelected)
        expect(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(nsciUnitPerfScentService.prevBenchmarkSelected)
        expect(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.measure).toEqual(nsciUnitPerfScentService.prevMeasureSelected)
        expect(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.unitType).toEqual(nsciUnitPerfScentService.prevUnitTypeSelected)
        expect(nsciUnitPerfScentService.unitList).toEqual(nsciUnitPerfScentService.prevUnitSelected)
        expect(nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.units).toEqual(nsciUnitPerfScentService.prevUnitSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsci-unit-perf-scent-reset', nsciUnitPerfScentService)
      })
    })
    describe('cancel => setPrevNsciRadials', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NSCI_RADIALS)
      })
      it('should set the NSCI Radials to previous state', function () {
        expect(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.metric).toEqual(nsciRadialScentService.prevMetricSelected)
        expect(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.benchmark).toEqual(nsciRadialScentService.prevBenchmarkSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsci-radial-scent-reset', nsciRadialScentService)
      })
    })
    describe('cancel => setPrevNurseSatUnitPerformance', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NURSE_SAT_UNIT_PERFORMANCE)
      })
      it('should set the Nurse Sat Unit Performance to previous state', function () {
        expect(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.metric).toEqual(nurseSatisfactionUnitPerfScentService.prevMetricSelected)
        expect(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected)
        expect(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.categories).toEqual(nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected)
        expect(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.unitType).toEqual(nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected)
        expect(unitTypeUnitService.unitList).toEqual(nurseSatisfactionUnitPerfScentService.prevUnitList)
        expect(nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.units).toEqual(nurseSatisfactionUnitPerfScentService.prevUnitSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-unit-perf-scent-reset', nurseSatisfactionUnitPerfScentService)
      })
    })
    describe('cancel => setPrevNurseSatRadials', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NURSE_SAT_RADIALS)
      })
      it('should set Nurse Sat Radials to Previous State', function () {
        expect(nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric).toEqual(nurseSatisfactionRadialScentService.prevMetricSelected)
        expect(nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.benchmark).toEqual(nurseSatisfactionRadialScentService.prevBenchmarkSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-radial-scent-reset', nurseSatisfactionRadialScentService)
      })
    })
    describe('cancel => setPrevNurseSatEngUnitPerformance', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NURSE_SAT_ENG_UNIT_PERFORMANCE)
      })
      it('should set Nurse Sat Eng Unit Performance to Previous State', function () {
        expect(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark).toEqual(nsatEngagementUnitPerfScentService.prevBenchmarkSelected)
        expect(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.categories).toEqual(nsatEngagementUnitPerfScentService.prevAnccCategorySelected)
        expect(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.units).toEqual(nsatEngagementUnitPerfScentService.prevUnitSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-engagement-unit-perf-scent-reset', nsatEngagementUnitPerfScentService)
      })
    })
    describe('cancel => setPrevNurseSatEngRadials', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.NURSE_SAT_ENG_RADIALS)
      })
      it('should set Nurse Sat Eng Radials to Previous State', function () {
        expect(nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark).toEqual(nsatEngagementRadialScentService.prevBenchmarkSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('nsat-engagement-radial-scent-reset', nsatEngagementRadialScentService)
      })
    })
    describe('cancel => setPrevWidgetPxRadials', function () {
      beforeEach(function () {
        setController()
        soiFooterVm.cancel(WIDGET_TYPE.PX_RADIALS)
      })
      it('should set radial scent service previous state', function () {
        expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.service).toEqual(pxRadialScentService.prevServiceSelected)
        expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.benchmark).toEqual(pxRadialScentService.prevBenchmarkSelected)
      })
      it('should call rootScope broadcast', function () {
        expect(rootScope.$broadcast).toHaveBeenCalledWith('px-radial-scent-reset', pxRadialScentService)
      })
    })
  })
  describe('cancel => setPrevWidgetPxRadials', function () {
    beforeEach(function () {
      setController()
      soiFooterVm.cancel(WIDGET_TYPE.PX_RADIALS)
    })
    it('should set radial scent service previous state', function () {
      expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.service).toEqual(pxRadialScentService.prevServiceSelected)
      expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.benchmark).toEqual(pxRadialScentService.prevBenchmarkSelected)
    })
    it('should call rootScope broadcast', function () {
      expect(rootScope.$broadcast).toHaveBeenCalledWith('px-radial-scent-reset', pxRadialScentService)
    })
  })

  function setController (widgetTypeId, notSpyScope) {
    soiFooterVm = controller('magnetSoiFooterController', {
      '$rootScope': rootScope,
      '$scope': notSpyScope === true ? scopeProvider : scope,
      '$state': {},
      '$sessionStorage': {},
      'ivhTreeviewMgr': {},
      'serviceSelectionService': {},
      'categorySurveyItemService': categorySurveyItemService,
      'unitService': unitService,
      'benchmarkPeergroupService': {},
      'unitTypeUnitService': unitTypeUnitService,
      'anccCategoryService': {},
      'benchmarkMetricTypeService': {},
      'measureService': {},
      'unitSearchService': {},
      'pxRadialScentService': pxRadialScentService,
      'pxUnitPerfScentService': pxUnitPerfScentService,
      'nurseSatisfactionRadialScentService': nurseSatisfactionRadialScentService,
      'nurseSatisfactionUnitPerfScentService': nurseSatisfactionUnitPerfScentService,
      'nsciRadialScentService': nsciRadialScentService,
      'nsciUnitPerfScentService': nsciUnitPerfScentService,
      'nsatEngagementRadialScentService': nsatEngagementRadialScentService,
      'nsatEngagementUnitPerfScentService': nsatEngagementUnitPerfScentService,
      'magnetSoiFooterService': magnetSoiFooterService,
      'scentMagnetService': {},
      'WIDGET_TYPE': WIDGET_TYPE,
      'multiservicewindowservice': multiservicewindowservice
    }, {npsWidgetTypeId: widgetTypeId})
  }
})
