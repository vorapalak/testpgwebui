describe('wizard save service', function () {
  var $timeout,
    $sessionStorage,
    globalMessagesService,
    widgetApi,
    wizardContainerService,
    fieldWidgetNameService,
    fieldDateTypeService,
    timeFrameProperty,
    fieldBreakoutService,
    fieldPeerGroupService,
    fieldBenchmarkService,
    fieldCmsViewService,
    fieldAdjustmentService,
    fieldChartTypeService,
    fieldYaxisService,
    fieldXaxisService,
    fieldFilterService,
    metricProperty,
    serviceSiteProperty,
    surveyItemGroupProperty,
    surveyItemProperty,
    widgetSaveService,
    _,
    updateCallback

  beforeEach(module('widgetSaveModule'))

  beforeEach(module(function ($provide) {
    $sessionStorage = {
      token: 'test',
      accountSelected: {clientId: 1},
      userProfile: {
        services: [
          {
            serviceId: 3,
            sites: [
              {siteId: 1, siteName: 'A'},
              {siteId: 2, siteName: '9A'},
              {siteId: 3, siteName: '9Z'}]
          }

        ]},
      boards: [{dashboardId: 1}],
      currentBoardId: 1,
      clientId: 70,
      parentClientId: 0
    }

    globalMessagesService = jasmine.createSpyObj('globalMessagesService', ['addMessage'])
    surveyItemProperty = jasmine.createSpyObj('getSelectedSurveyItems', ['getSelectedSurveyItems'])
    timeFrameProperty = jasmine.createSpyObj('getTimeFrame', ['getTimeFrame'])
    serviceSiteProperty = { serviceId: 1,
      serviceSelected: {serviceId: 1},
      getSelectedSites: jasmine.createSpy('getSelectedSites'),
      getAllSitesFlag: jasmine.createSpy('getAllSitesFlag')
    }

    wizardContainerService = {activeWizard: {current: { id: 1 }}, editWidgetObject: false}
    fieldWidgetNameService = {widgetnameSelected: 'test name'}
    fieldChartTypeService = {chartTypeSelected: {id: 1}}
    fieldDateTypeService = {}
    fieldBenchmarkService = {}
    fieldPeerGroupService = {}
    fieldCmsViewService = {}
    fieldXaxisService = {}
    fieldYaxisService = {}
    fieldAdjustmentService = {}
    fieldFilterService = { getSelectedfilters: jasmine.createSpy('getSelectedfilters') }
    fieldBreakoutService = {getBreakout: jasmine.createSpy('getBreakout')}
    metricProperty = {metric: {metricId: 0}}
    surveyItemGroupProperty = {}
    widgetApi = {save: jasmine.createSpy('save'), update: jasmine.createSpy('update')}
    _ = jasmine.createSpyObj('_', ['find', 'findWhere', 'max'])
    _.findWhere.and.returnValue($sessionStorage.boards[0])
    $timeout = jasmine.createSpy('timeout')

    $provide.value('$timeout', $timeout)
    $provide.value('$sessionStorage', $sessionStorage)
    $provide.value('globalMessagesService', globalMessagesService)
    $provide.value('widgetApi', widgetApi)
    $provide.value('wizardContainerService', wizardContainerService)
    $provide.value('fieldFilterService', fieldFilterService)
    $provide.value('fieldWidgetNameService', fieldWidgetNameService)
    $provide.value('fieldDateTypeService', fieldDateTypeService)
    $provide.value('timeFrameProperty', timeFrameProperty)
    $provide.value('fieldFilterService', fieldFilterService)
    $provide.value('fieldBreakoutService', fieldBreakoutService)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('fieldBenchmarkService', fieldBenchmarkService)
    $provide.value('fieldCmsViewService', fieldCmsViewService)
    $provide.value('fieldAdjustmentService', fieldAdjustmentService)
    $provide.value('fieldChartTypeService', fieldChartTypeService)
    $provide.value('fieldYaxisService', fieldYaxisService)
    $provide.value('fieldXaxisService', fieldXaxisService)
    $provide.value('metricProperty', metricProperty)
    $provide.value('serviceSiteProperty', serviceSiteProperty)
    $provide.value('surveyItemGroupProperty', surveyItemGroupProperty)
    $provide.value('surveyItemProperty', surveyItemProperty)
    $provide.value('_', _)
  })
   )

  beforeEach(inject(function ($injector) { widgetSaveService = $injector.get('widgetSaveService') }))

  describe('callSaveWidgetApi', function () {
    beforeEach(function () {
      mockData()
      widgetSaveService.callSaveWidgetApi()
    })

    it('should create widgetSave object with correct AllSites flag', function () {
      expect(widgetApi.save).toHaveBeenCalledWith(jasmine.objectContaining({AllSites: true}))
    })

    it('should create widgetSave object with correct peergroup', function () {
      expect(widgetApi.save).toHaveBeenCalledWith(jasmine.objectContaining({PeerGroupId: 1}))
    })
  })

  describe('callUpdateWidgetApi', function () {
    var currentWidget

    beforeEach(function () {
      mockData()
      currentWidget = {
        configuration: {
          widgetId: 1
        },
        widgetDetail: {
          chartType: {
            id: 1
          },
          widgetType: {
            id: 1
          },
          dateTo: '01/01/2017',
          dateFrom: '01/01/2017'
        }
      }

      $sessionStorage.boards[0] = {
        dashboardId: 1,
        widgets: [currentWidget]
      }

      wizardContainerService.editWidgetObject = {widgetId: 1}

      _.findWhere.and.returnValue($sessionStorage.boards[0])
      _.find.and.returnValue(currentWidget)

      widgetApi.update.and.returnValue({
        $promise: {
          then: function (callback) {
            updateCallback = callback
          }
        }
      })
    })

    describe('All sites true', function () {
      it('it should update all sites property to true', function () {
        widgetSaveService.callUpdateWidgetApi()
        updateCallback()
        expect(currentWidget.widgetDetail.allSites).toBe(true)
      })
    })

    describe('All sites false', function () {
      beforeEach(function () {
        serviceSiteProperty.getAllSitesFlag.and.returnValue(false)
        widgetSaveService.callUpdateWidgetApi()
        updateCallback()
      })
      it('it should update all sites property to false', function () {
        expect(currentWidget.widgetDetail.allSites).toBe(false)
      })
    })

    describe('dateTo and dateFrom should be reset', function () {
      it('it should update all sites property to true', function () {
        widgetSaveService.callUpdateWidgetApi()
        updateCallback()
        expect(currentWidget.widgetDetail.dateTo).toBe('01/01/2016')
        expect(currentWidget.widgetDetail.dateFrom).toBe('01/01/2016')
      })
    })

    describe('when the survey item group changes', function () {
      it('should update the widget detail survey item group', function () {
        currentWidget.widgetDetail.surveyItemGroupId = 3
        surveyItemGroupProperty.surveyItemGroupId = 1

        widgetSaveService.callUpdateWidgetApi()
        updateCallback()

        expect(currentWidget.widgetDetail.surveyItemGroupId).toEqual(1)
      })
    })
  })

  function mockData () {
    serviceSiteProperty.getAllSitesFlag.and.returnValue(true)
    serviceSiteProperty.getSelectedSites.and.returnValue([1, 2, 3])
    surveyItemProperty.getSelectedSurveyItems.and.returnValue({
      pressGaneySurveyItems: [{SurveyItemId: 1, SurveyItemSectionId: 1, itemName: 'Test Pg', surveyItems: []}],
      cahpsSurveyItems: [{SurveyItemId: 2, SurveyItemSectionId: 1, itemName: 'Test Cahps', surveyItems: []}]
    })
    fieldBreakoutService.getBreakout.and.returnValue({itemId: 1, breakoutTypeId: 1})
    timeFrameProperty.getTimeFrame.and.returnValue({id: 1, dateRange: {startDate: '01/01/2016', endDate: '01/01/2016'}})
    timeFrameProperty.timeFrame = {
      dateRange: {
        startDate: {},
        endDate: {}
      }
    }
    widgetApi.save.and.returnValue({$promise: jasmine.createSpyObj('save', ['then'])})
    fieldPeerGroupService.peerGroupSelected = {id: 1}
  }
})
