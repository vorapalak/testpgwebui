'use strict'

/*

  Widget Create Model

*/

angular.module('wizardContainerModule.service', ['utilityModule.arrays'])
  .factory('wizardContainerService',
  [
    'fieldWidgetNameService',
    'serviceSiteProperty',
    'surveyItemProperty',
    'fieldDateTypeService',
    'fieldFilterService',
    'fieldBreakoutService',
    'fieldPeerGroupService',
    'fieldBenchmarkService',
    'fieldCmsViewService',
    'fieldAdjustmentService',
    'fieldChartTypeService',
    'fieldYaxisService',
    'fieldXaxisService',
    'metricProperty',
    'surveyItemGroupProperty',
    'timeFrameProperty',
    '$sessionStorage',
    '_',

    function (
      fieldWidgetNameService,
      serviceSiteProperty,
      surveyItemProperty,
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
      surveyItemGroupProperty,
      timeFrameProperty,
      $sessionStorage,
      _
    ) {
      var wizardContainerService = {}

      wizardContainerService.show = false
      wizardContainerService.newWidget = true // New widget TRUE, or FALSE

      wizardContainerService.toggleView = function () {
        wizardContainerService.show = !wizardContainerService.show
        if (wizardContainerService.show) {
          wizardContainerService.openWizard(0)
        }
      }

      wizardContainerService.closeAndReset = function () {
        wizardContainerService.show = false
        wizardContainerService.resetModel()
      }

      wizardContainerService.resetModel = function () {
        // Wizard Properties
        wizardContainerService.activeWizard = {}
        // which wizard is open
        wizardContainerService.activeWizard.current = { id: 0 }
      }

      wizardContainerService.openWizard = function (wizardId, widgetObject) {
        console.log(widgetObject, 'WIDGET OBJECT on OPEN WIZARD')
        // Important
        // wizardId 0 means its a new widget wizard

        wizardContainerService.show = true
        // 0 == new
        if (wizardId === 0) {
          wizardContainerService.newWidget = true
          if (wizardContainerService.editWidgetObject) {
            wizardContainerService.editWidgetObject.widgetId = 0
          }

          // Wizard Properties
          wizardContainerService.activeWizard = {}
          // which wizard is open
          wizardContainerService.activeWizard.current = { id: 0 }
          resetAllFields()
          serviceSiteProperty.allSites = true
          // Any number == the wizard ID
        } else {
          wizardContainerService.newWidget = false
          resetAllFields()
          setEditWidgetData(wizardId, widgetObject)
        }
      }

      function setEditWidgetData (wizardId, widgetObject) {
        window.fs = timeFrameProperty

        wizardContainerService.editWidgetObject = widgetObject

        // fieldWidgetNameService
        fieldWidgetNameService.widgetNameSelected = widgetObject.name

        // serviceSiteProperty
        serviceSiteProperty.serviceList = angular.copy($sessionStorage.userProfile.services)
        var selected = _.find(serviceSiteProperty.serviceList, { serviceId: widgetObject.serviceIds[0] })
        serviceSiteProperty.serviceSelected = selected

        if (widgetObject.allSites) {
          serviceSiteProperty.setAllSites()
        } else {
          serviceSiteProperty.setSelectedSites(widgetObject.siteIds)
        }

        // metric field
        metricProperty.metrics = widgetObject.metrics
        metricProperty.metric = widgetObject.metrics[0]

        // peerGroup field
        if (widgetObject.peerGroups) {
          fieldPeerGroupService.peerGroupList = widgetObject.peerGroups
          fieldPeerGroupService.peerGroupSelected = {
            id: widgetObject.peerGroups[0].peerGroupId,
            label: widgetObject.peerGroups[0].name
          }
        }

        // benchmarkGroup field
        fieldBenchmarkService.benchmarkList = widgetObject.benchmarkGroup
        fieldBenchmarkService.benchmarkSelected = widgetObject.benchmarkGroup

        // surveyItemProperty
        surveyItemProperty.reset()

        // fieldDateTypeService
        fieldDateTypeService.dateTypeList = null
        fieldDateTypeService.dateTypeSelected = null

        // timeFrameProperty
        console.log('Loading Timeframe PRE', timeFrameProperty.timeFrame)
        fieldFilterService.timeFrame = null

        timeFrameProperty.timeFrame = widgetObject.widgetTypeTimeframe
        timeFrameProperty.timeFrame.dateRange = {
          startDate: widgetObject.dateFrom,
          endDate: widgetObject.dateTo,
          dateType: (widgetObject.widgetTypeTimeframe.isCustom) ? 'custom' : 'preset'
        }
        timeFrameProperty.timeFrame = timeFrameProperty.setTimeFrame(widgetObject.widgetTypeTimeframe)

        // fieldFilterService
        fieldFilterService.filterList = null

        // fieldBreakoutService
        fieldBreakoutService.breakoutList = null
        fieldBreakoutService.breakoutSelected = null

        // fieldCmsViewService
        fieldCmsViewService.skipLogicSelected = null

        // fieldAdjustmentService
        fieldAdjustmentService.adjustmentSelected = null

        // fieldChartTypeService
        fieldChartTypeService.chartTypeList = null
        fieldChartTypeService.chartTypeSelected = null

        // fieldYaxisService
        fieldYaxisService.yaxisSetting = null
        fieldYaxisService.fixedYmin = 0
        fieldYaxisService.fixedYmax = 0

        // fieldXaxisService
        fieldXaxisService.xaxisList = null
        fieldXaxisService.xaxisSelected = null

        console.log(JSON.stringify(widgetObject))
        surveyItemGroupProperty.serviceId = serviceSiteProperty.serviceSelected.serviceId
        surveyItemGroupProperty.surveyItemGroupId = widgetObject.surveyItemGroupId

        // wizard Properties
        wizardContainerService.activeWizard = {}
        // which wizard is open
        wizardContainerService.activeWizard.current = {
          id: wizardId,
          defaultName: ''
        }
      }

      function resetAllFields () {
        // reset all data for the wizard
        fieldWidgetNameService.reset()
        fieldDateTypeService.reset()
        fieldFilterService.reset()
        fieldBreakoutService.reset()
        fieldPeerGroupService.reset()
        fieldBenchmarkService.reset()
        fieldCmsViewService.reset()
        fieldAdjustmentService.reset()
        fieldChartTypeService.reset()
        fieldYaxisService.reset()
        fieldXaxisService.reset()
        metricProperty.reset()
        serviceSiteProperty.reset()
        surveyItemGroupProperty.reset()
        surveyItemProperty.reset()
        timeFrameProperty.reset()
      }

      return wizardContainerService
    }
  ]
  )
