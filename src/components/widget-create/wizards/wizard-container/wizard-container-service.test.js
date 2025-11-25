describe('wizard container service', function () {
  var fieldWidgetNameService,
    fieldDateTypeService,
    fieldFilterService,
    fieldBreakoutService,
    fieldPeerGroupService,
    fieldBenchmarkService,
    fieldCmsViewService,
    fieldAdjustmentService,
    fieldChartTypeService,
    fieldYaxisService,
    fieldXaxisService,
    metricProperty,
    serviceSiteProperty,
    surveyItemGroupProperty,
    surveyItemProperty,
    timeFrameProperty,
    $sessionStorage,
    wizardContainerService

  beforeEach(module('wizardContainerModule.service'))

  beforeEach(module(function ($provide) {
    $sessionStorage = {
      token: 'test',
      accountSelected: { clientId: 1 },
      userProfile: {
        services: [{
          serviceId: 3,
          sites: [
            { siteId: 1, siteName: 'A' },
            { siteId: 2, siteName: '9A' },
            { siteId: 3, siteName: '9Z' }
          ]
        }]
      }
    }

    fieldDateTypeService = { reset: jasmine.createSpy('resetAllFields') }
    fieldFilterService = { reset: jasmine.createSpy('resetAllFields') }
    fieldBreakoutService = { reset: jasmine.createSpy('resetAllFields') }
    fieldPeerGroupService = { reset: jasmine.createSpy('resetAllFields') }
    fieldBenchmarkService = { benchmarkList: null, reset: jasmine.createSpy('resetAllFields') }
    fieldCmsViewService = { reset: jasmine.createSpy('resetAllFields') }
    fieldAdjustmentService = { reset: jasmine.createSpy('resetAllFields') }
    fieldChartTypeService = { reset: jasmine.createSpy('resetAllFields') }
    fieldYaxisService = { reset: jasmine.createSpy('resetAllFields') }
    fieldXaxisService = { reset: jasmine.createSpy('resetAllFields') }
    fieldWidgetNameService = { reset: jasmine.createSpy('resetAllFields') }

    metricProperty = jasmine.createSpyObj('metricProperty', ['reset'])
    serviceSiteProperty = jasmine.createSpyObj('serviceSiteProperty', [
      'getSelectedSites',
      'reset',
      'setSelectedSites',
      'setAllSites'
    ])
    serviceSiteProperty.serviceSelected = { serviceId: 1 },
      serviceSiteProperty.allSites = false
    surveyItemGroupProperty = jasmine.createSpyObj('surveyItemGroupProperty', ['reset'])
    surveyItemProperty = { reset: jasmine.createSpy('resetAllFields') }
    timeFrameProperty = jasmine.createSpyObj('timeFrameProperty', ['reset', 'setTimeFrame'])

    $provide.value('fieldWidgetNameService', fieldWidgetNameService)
    $provide.value('serviceSiteProperty', serviceSiteProperty)
    $provide.value('$sessionStorage', $sessionStorage)
    $provide.value('surveyItemProperty', surveyItemProperty)
    $provide.value('fieldDateTypeService', fieldDateTypeService)
    $provide.value('timeFrameProperty', timeFrameProperty)
    $provide.value('fieldFilterService', fieldFilterService)
    $provide.value('fieldBreakoutService', fieldBreakoutService)
    $provide.value('metricProperty', metricProperty)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('fieldBenchmarkService', fieldBenchmarkService)
    $provide.value('fieldCmsViewService', fieldCmsViewService)
    $provide.value('fieldAdjustmentService', fieldAdjustmentService)
    $provide.value('fieldChartTypeService', fieldChartTypeService)
    $provide.value('fieldYaxisService', fieldYaxisService)
    $provide.value('fieldXaxisService', fieldXaxisService)
    $provide.value('surveyItemGroupProperty', surveyItemGroupProperty)
    $provide.value('timeFrameProperty', timeFrameProperty)
  }))

  beforeEach(inject(function ($injector) { wizardContainerService = $injector.get('wizardContainerService') })) // inject a service

  describe('openWizard()', function () {
    it('should set allSites to true value for new Widget', function () {
      var wizardId = 0
      wizardContainerService.openWizard(wizardId, { allSites: true })
      expect(serviceSiteProperty.allSites).toEqual(true)
    })

    it('should set allSites to saved value for existing Widget (true)', function () {
      var wizardId = 333
      var widgetObject1 = { serviceIds: [3], siteIds: [1, 2], metrics: [1], widgetTypeTimeframe: { isCustom: false }, allSites: true }
      wizardContainerService.openWizard(wizardId, widgetObject1)
      expect(serviceSiteProperty.setAllSites).toHaveBeenCalled()
    })

    it('should set allSites to saved value for existing Widget (false)', function () {
      var wizardId = 332
      var widgetObject2 = { serviceIds: [3], siteIds: [1, 2], metrics: [1], widgetTypeTimeframe: { isCustom: false }, allSites: false }
      wizardContainerService.openWizard(wizardId, widgetObject2)
      expect(serviceSiteProperty.allSites).toEqual(widgetObject2.allSites)
      expect(serviceSiteProperty.setAllSites).not.toHaveBeenCalled()
    })

    it('should set peergroup', function () {
      var wizardId = 123
      var widgetObject = {
        serviceIds: [3],
        siteIds: [1, 2, 3],
        metrics: [1],
        widgetTypeTimeframe: { isCustom: false },
        allSites: true,
        peerGroups: [{ peerGroupId: 1, name: 'pg' }]
      }

      wizardContainerService.openWizard(wizardId, widgetObject)
      expect(fieldPeerGroupService.peerGroupSelected.id).toBe(widgetObject.peerGroups[0].peerGroupId)
    })
  })
})
