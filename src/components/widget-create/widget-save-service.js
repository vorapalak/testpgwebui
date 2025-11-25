'use strict'

angular.module('widgetSaveModule', ['utilityModule.arrays']).factory('widgetSaveService',
  [
    '$timeout',
    '$sessionStorage',
    'globalMessagesService',
    'widgetApi',
    'wizardContainerService',
    'fieldWidgetNameService',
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
    'serviceSiteProperty',
    'surveyItemGroupProperty',
    'surveyItemProperty',
    'timeFrameProperty',
    '_',
    function (
            $timeout,
            $sessionStorage,
            gmService,
            widgetApi,
            wizardContainerService,
            fieldWidgetNameService,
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
            _
          ) {
      var widgetSaveService = {}

      var selectedSectionSurveyItems

      widgetSaveService.callSaveWidgetApi = function () {
        selectedSectionSurveyItems = surveyItemProperty.getSelectedSurveyItems()
        var saveWidgetObject = getSaveWidgetObject(selectedSectionSurveyItems)
        callSaveWidgetApi(saveWidgetObject)
      }

      widgetSaveService.callUpdateWidgetApi = function () {
        selectedSectionSurveyItems = surveyItemProperty.getSelectedSurveyItems()
        var saveWidgetObject = getSaveWidgetObject(selectedSectionSurveyItems)
        callUpdateWidgetApi(saveWidgetObject)
      }

      function getSaveWidgetObject (selectedSectionSurveyItems) {
        var sectionAndSurveyArrays = getSectionAndSurveyArrays(selectedSectionSurveyItems)
        var dimension = getWidgetDimension(wizardContainerService.activeWizard.current.id)
        var currentBoard = _.findWhere($sessionStorage.boards, {dashboardId: $sessionStorage.currentBoardId})

        var timeFrame = timeFrameProperty.getTimeFrame()

        var saveWidgetObject = {
          WidgetId: (wizardContainerService.editWidgetObject) ? wizardContainerService.editWidgetObject.widgetId : 0,
          Name: fieldWidgetNameService.widgetNameSelected,
          ActionMethod: 'FullSave', // use 'NameSave' if saving only name
          Description: 'description',
          ClientId: $sessionStorage.userProfile.clientId,
          ParentClientId: $sessionStorage.userProfile.parentClientId,
          WidgetTypeId: wizardContainerService.activeWizard.current.id,
          CharTypeId: getChartTypeId(),

          WidgetTypeTimeframeId: timeFrame.id,
          DateFrom: timeFrame.dateRange.startDate,
          DateTo: timeFrame.dateRange.endDate,
          DateTypeId: (fieldDateTypeService.dateTypeSelected) ? fieldDateTypeService.dateTypeSelected.id : null,

          BenchmarkGroupId: (fieldBenchmarkService.benchmarkSelected) ? fieldBenchmarkService.benchmarkSelected.benchmarkGroupId : null,
          BenchmarkBy: (fieldBenchmarkService.benchmarkSelected) ? fieldBenchmarkService.benchmarkSelected.benchmarkBy : 'Not Selected',
          PeerGroupId: (fieldPeerGroupService.peerGroupSelected) ? fieldPeerGroupService.peerGroupSelected.id : null,
          PeerGroupName: (fieldPeerGroupService.peerGroupSelected) ? fieldPeerGroupService.peerGroupSelected.label : 'Not Selected',
          MinimumN: 0, // Need change
          IsCmsView: fieldCmsViewService.skipLogicSelected,
          IsCalibrated: (fieldAdjustmentService.adjustmentSelected) ? fieldAdjustmentService.adjustmentSelected.id : null,
          MinimumY: (fieldYaxisService.yaxisSetting === 'fixed') ? fieldYaxisService.fixedYmin : null,
          MaximumY: (fieldYaxisService.yaxisSetting === 'fixed') ? fieldYaxisService.fixedYmax : null,
          WidgetXAxis: {
            XAxisTypeId: (fieldXaxisService.xaxisSelected) ? fieldXaxisService.xaxisSelected.xaxisTypeId : 0,
            FilterId: (fieldXaxisService.xaxisSelected) ? fieldXaxisService.xaxisSelected.id : 0
          },

          DashboardWidget: {
            DashboardId: $sessionStorage.currentBoardId,
            WidgetId: (wizardContainerService.editWidgetObject) ? wizardContainerService.editWidgetObject.widgetId : 0,
                  // By not specifying the Exact Rows and Columns,
                  // Gridster will automatically fill the next
                  // available empty location
            RowStart: getLastRowStartNumber(currentBoard),
            ColumnStart: 0,
            RowSpan: dimension.height, // height
            ColumnSpan: dimension.width   // width
          },
          ServiceIds: [
            serviceSiteProperty.serviceSelected.serviceId
          ],
          SiteIds: serviceSiteProperty.getSelectedSites(),
          Filters: getFilterValueArray(fieldFilterService.getSelectedfilters()),
          SurveyItemSections: sectionAndSurveyArrays.sectionArray,
          SurveyItemIds: sectionAndSurveyArrays.surveyItemIdArray,
          IsSurveyItemOverallSelected: isSurveyItemOverallSelected(),
          Breakouts: [
            {
              BreakoutId: fieldBreakoutService.getBreakout().itemId,
              BreakoutTypeId: fieldBreakoutService.getBreakout().breakoutTypeId
            }
          ],
          MetricIds: [
            (metricProperty.metric) ? metricProperty.metric.metricId : null
          ],
          Metrics: [
            {
              metricId: metricProperty.metric.metricId,
              name: metricProperty.metric.name,
              label: metricProperty.metric.label,
              default: metricProperty.metric.default
            }
          ],
          AllSites: serviceSiteProperty.getAllSitesFlag(),
          surveyItemGroupId: surveyItemGroupProperty.surveyItemGroupId
        }

        return saveWidgetObject
      }

      function callSaveWidgetApi (saveWidgetObject) {
        widgetApi.save(saveWidgetObject)
        .$promise.then(function (data) {
          gmService.addMessage('Widget has been successfully created.', 'success')

          var currentBoard = _.findWhere($sessionStorage.boards, {dashboardId: $sessionStorage.currentBoardId})

          var widgetObjectPrepared = {
            'configuration': {
              'widgetId': data.response.widgetId,
              'widgetTypeId': saveWidgetObject.WidgetTypeId,
              'chartTypeId': saveWidgetObject.CharTypeId,
              'timeFrameId': saveWidgetObject.WidgetTypeTimeframeId,
              'name': saveWidgetObject.Name,
              'description': 'description',
              'dateFrom': saveWidgetObject.DateFrom,
              'dateTo': saveWidgetObject.DateTo,
              'benchmarkId': saveWidgetObject.BenchmarkGroupId,
              'minimumN': saveWidgetObject.MinimumN,
              'isCmsView': saveWidgetObject.IsCmsView,
              'isCalibrated': saveWidgetObject.IsCalibrated
            },
            'layout': {
              'dashboardId': currentBoard.dashboardId,
              'rowStart': saveWidgetObject.DashboardWidget.RowStart,
              'columnStart': saveWidgetObject.DashboardWidget.ColumnStart,
              'rowSpan': saveWidgetObject.DashboardWidget.RowSpan,
              'columnSpan': saveWidgetObject.DashboardWidget.ColumnSpan
            },
            'widgetDetail': {
              'widgetId': data.response.widgetId,
              'name': saveWidgetObject.Name,
              'description': saveWidgetObject.Description,
              'widgetType': {
                'defaultName': getWidgetTypeById(),
                'id': saveWidgetObject.WidgetTypeId
              },
              'chartType': {
                'id': saveWidgetObject.CharTypeId
              },
              'widgetTypeTimeframe': angular.copy(timeFrameProperty.timeFrame),
              'dateFrom': saveWidgetObject.DateFrom,
              'dateTo': saveWidgetObject.DateTo,
              'dateType': {
                'id': saveWidgetObject.DateTypeId
              },
              'benchmarkGroup': {
                benchmarkGroupId: saveWidgetObject.BenchmarkGroupId,
                benchmarkBy: saveWidgetObject.BenchmarkBy
              },
              'peerGroups': [
                {
                  peerGroupId: saveWidgetObject.PeerGroupId,
                  name: saveWidgetObject.PeerGroupName
                }
              ],
              'serviceIds': saveWidgetObject.ServiceIds,
              'siteIds': saveWidgetObject.SiteIds,
              'isSurveyItemOverallSelected': saveWidgetObject.IsSurveyItemOverallSelected,
              'surveyItems': saveWidgetObject.SurveyItemIds,
              'surveyItemSections': getSectionIdsArray(saveWidgetObject.SurveyItemSections),

              'metrics': saveWidgetObject.Metrics,
              surveyItemGroupId: saveWidgetObject.surveyItemGroupId
            }
          }
          currentBoard.widgets.push(widgetObjectPrepared)
        }, function () {
          gmService.addMessage('An error occured while creating widget. Please try again.', 'error')
        })
      }

      function callUpdateWidgetApi (saveWidgetObject) {
        widgetApi.update(saveWidgetObject)
        .$promise.then(function (data) {
          gmService.addMessage('Widget has been successfully updated.', 'success')

          var currentBoard = _.findWhere($sessionStorage.boards, {dashboardId: $sessionStorage.currentBoardId})
          var currentWidget = _.find(currentBoard.widgets, function (widget) {
            return widget.configuration.widgetId === wizardContainerService.editWidgetObject.widgetId
          })

          currentWidget.configuration.chartTypeId = saveWidgetObject.CharTypeId
          currentWidget.widgetDetail.chartType.id = saveWidgetObject.CharTypeId

          currentWidget.configuration.widgetTypeId = 0
          currentWidget.widgetDetail.widgetType.id = 0

          $timeout(function () {
            currentWidget.configuration.widgetTypeId = saveWidgetObject.WidgetTypeId
            currentWidget.widgetDetail.widgetType.id = saveWidgetObject.WidgetTypeId
          }, 200)

          currentWidget.configuration.name = saveWidgetObject.Name
          currentWidget.widgetDetail.name = saveWidgetObject.Name
          currentWidget.widgetDetail.serviceIds = saveWidgetObject.ServiceIds
          currentWidget.widgetDetail.siteIds = saveWidgetObject.SiteIds
          currentWidget.widgetDetail.isSurveyItemOverallSelected = saveWidgetObject.IsSurveyItemOverallSelected
          currentWidget.widgetDetail.surveyItems = saveWidgetObject.SurveyItemIds
          currentWidget.widgetDetail.surveyItemSections = getSectionIdsArray(saveWidgetObject.SurveyItemSections)

          currentWidget.widgetDetail.widgetTypeTimeframe = angular.copy(timeFrameProperty.timeFrame)
          currentWidget.widgetDetail.dateFrom = saveWidgetObject.DateFrom
          currentWidget.widgetDetail.dateTo = saveWidgetObject.DateTo
          currentWidget.widgetDetail.benchmarkGroup = {
            benchmarkGroupId: saveWidgetObject.BenchmarkGroupId,
            benchmarkBy: saveWidgetObject.BenchmarkBy
          }
          currentWidget.widgetDetail.peerGroups = [
            {
              peerGroupId: saveWidgetObject.PeerGroupId,
              name: saveWidgetObject.PeerGroupName
            }
          ]
          currentWidget.widgetDetail.metrics = saveWidgetObject.Metrics
          currentWidget.widgetDetail.allSites = saveWidgetObject.AllSites
          currentWidget.widgetDetail.surveyItemGroupId = saveWidgetObject.surveyItemGroupId
        }, function () {
          gmService.addMessage('An error occured while creating widget. Please try again.', 'error')
        })
      }

      function getChartTypeId () {
        const surveyItemTrend = 1;
        const surveyItemComparison = 2;
        const scorecardTile = 3;
        const breakoutComparison = 4;
        const summaryDataTable = 5;
        const greatestIncreasesDecreases = 14;

        const lineGraph = 1
        const donutChart = 2
        const columnChart = 3
        const table = 4
        const radial = 5
        const columnLineTableChart = 6
        
        var id = wizardContainerService.activeWizard.current.id

        if (id === scorecardTile)
          return donutChart

        if (id === summaryDataTable || id === greatestIncreasesDecreases)
          return table

        if (fieldChartTypeService.chartTypeSelected) 
          return fieldChartTypeService.chartTypeSelected.id

        return null
      }

      function getWidgetTypeById () {
        const surveyItemTrend = 1;
        const surveyItemComparison = 2;
        const scorecardTile = 3;
        const breakoutComparison = 4;
        const summaryDataTable = 5;
        const greatestIncreasesDecreases = 14;

        var id = wizardContainerService.activeWizard.current.id

        if (id === surveyItemTrend)
          return 'Survey Item Trend'
        if (id === surveyItemTrend)
          return 'Survey Item Comparison'
        if (id === scorecardTile)
          return 'Scorecard Tile'
        if (id === breakoutComparison)
          return 'Breakout Comparison'
        if (id === summaryDataTable)
          return 'Summary Data Table'
        if (id === greatestIncreasesDecreases)
          return 'Greatest Increases and Decreases'

        return null
      }

      function getFilterValueArray (filterListArray) {
        var filterValueArray = []

        if (filterListArray) {
          filterListArray.forEach(function (filter) {
            filter.values.forEach(function (filterValue) {
              filterValueArray.push(
                {
                  WidgetId: 0,
                  FilterId: filter.id,
                  Value: filterValue.name,
                  RangeFrom: '',
                  RangeTo: ''
                }
            )
            })
          })
        }
        return filterValueArray
      }

      function getSectionAndSurveyArrays (selectedSectionSurveyItems) {
        var cahpsItems = compileSectionSurveyItemArray(selectedSectionSurveyItems.cahpsSurveyItems)
        var pgItems = compileSectionSurveyItemArray(selectedSectionSurveyItems.pressGaneySurveyItems)

        return {
          'sectionArray': cahpsItems.sectionArray.concat(pgItems.sectionArray),
          'surveyItemIdArray': cahpsItems.surveyItemIdArray.concat(pgItems.surveyItemIdArray)
        }
      }

      function compileSectionSurveyItemArray (sectionSurveyList) {
        var sectionArray = []
        var surveyItemIdArray = []

        sectionSurveyList.forEach(function (sectionItem) {
        //  if section is selected        && is Not Overall
          if (sectionItem.itemName !== 'Overall') {
          // make section and survey array
            sectionItem.surveyItems.forEach(function (surveyItem) {
            // if section
              if (surveyItem.isSection === true) {
                sectionArray.push({
                  SurveyItemSectionId: surveyItem.surveyItemSectionId,
                  SurveyItemSectionTypeId: surveyItem.surveyItemSectionTypeId
                })
              } else {
                surveyItemIdArray.push(surveyItem.surveyItemId)
              }
            })
          }
        })

        return {
          'sectionArray': sectionArray,
          'surveyItemIdArray': surveyItemIdArray
        }
      }

      function isSurveyItemOverallSelected () {
        var isSurveyItemOverallSelected = false

        if (selectedSectionSurveyItems.pressGaneySurveyItems[0] && selectedSectionSurveyItems.pressGaneySurveyItems[0].itemName === 'Overall') {
          isSurveyItemOverallSelected = true
        }

        return isSurveyItemOverallSelected
      }

      function getWidgetDimension (widgetTypeId) {
        var dimension = {
          width: 3,
          height: 10
        }

      // Survey Item Trend
        if (widgetTypeId === 1) {
          dimension = {
            width: 3,
            height: 10
          }

      // Survey Item Comparison
        } else if (widgetTypeId === 2) {
          dimension = {
            width: 3,
            height: 10
          }

      // Scorecard Tile
        } else if (widgetTypeId === 3) {
          dimension = {
            width: 1,
            height: 10
          }

      // Breakout Comparison
        } else if (widgetTypeId === 4) {
          dimension = {
            width: 3,
            height: 10
          }
      // Summary Data Table
        } else if (widgetTypeId === 5) {
          dimension = {
            width: 3,
            height: 20
          }
        }

        return dimension
      }

      function getSectionIdsArray (sectionObjArray) {
        var sectionIdsArr = []

        sectionObjArray.forEach(function (sectionObj) {
          sectionIdsArr.push(sectionObj.SurveyItemSectionId)
        })

        return sectionIdsArr
      }

      function getLastRowStartNumber (currentBoard) {
        var maxRowStartNumber

        var rowStartMaxObject = _.max(currentBoard.widgets, function (widget) { return widget.layout.rowStart })

        if (typeof rowStartMaxObject === 'object') {
          maxRowStartNumber = rowStartMaxObject.layout.rowStart + rowStartMaxObject.layout.rowSpan
        }

        return maxRowStartNumber
      }

      return widgetSaveService
    }

  ])
