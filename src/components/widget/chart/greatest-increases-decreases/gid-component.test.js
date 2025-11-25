'use strict'

describe('gidModule.component', function () {
  var target,
    $scope,
    mockUiGridTreeBaseService,
    mockChartDataApi,
    mockGidService,
    mockGidWidgetHelper,
    mockGidGridHelper,
    mockQuestions,
    mockMetrics,
    mockApigetTreeviewDataById,
    getChartDataByWidgetId,
    mockWidgetData,
    mockBaseGridOptions,
    fieldPeerGroupService,
    uiGridConstants,
    mockWidgetStates, 
    mockWidgetMessages,
    _

  beforeEach(module('gidModule.component'))
  beforeEach(inject(function ($rootScope, $componentController) {
    mockWidgetData = {
      response: {
        widgetDetail: {},
        results: [],
        data: []
      }
    }
    mockMetrics = jasmine.createSpyObj('metrics', [
      'isScore',
      'isRank',
      'isTopBoxScore',
      'isTopBoxRank',
      'isMeanScore',
      'isMeanRank'
    ])
    mockBaseGridOptions = {
      gridApi: { core: jasmine.createSpyObj('core', ['notifyDataChange']) },
      columnDefs: [
        { displayName: 'Type' },
        { displayName: 'Question' },
        { displayName: null },
        { displayName: null },
        { displayName: null },
        { displayNmae: null },
        { displayName: null }
      ]
    }
    mockWidgetStates = {
      NO_DATA_AVAILABLE: 'NO_DATA_AVAILABLE',
      REQUEST_TIMEOUT: 'REQUEST_TIMEOUT',
    }

    mockWidgetMessages = jasmine.createSpyObj('widgetMessage', ['get'])
    mockWidgetMessages.get.and.callFake(function (state) {
      if (state === 'NO_DATA_AVAILABLE') {
        return 'No surveys have been returned for this timeframe, measure, and/or service.\n\nPlease review your widget settings.'
      } else {
        return 'Your request has taken longer than expected to complete. \n\nPlease refresh your browser to try again, or adjust your parameters.'
      }
    })
    mockQuestions = jasmine.createSpyObj('questions', ['isPG', 'isCahps'])
    mockGidService = jasmine.createSpyObj('gidService', [''])
    $scope = $rootScope.$new()
    mockChartDataApi = jasmine.createSpyObj('chartDataApi', ['getChartDataByWidgetId'])
    mockApigetTreeviewDataById = {
      $promise: jasmine.createSpyObj('$promise', ['then'])
    }
    mockApigetTreeviewDataById.$promise.then.and.callFake(function (callback) {
      getChartDataByWidgetId = callback.bind(this, mockWidgetData)
    })

    mockChartDataApi.getChartDataByWidgetId.and.returnValue(mockApigetTreeviewDataById)
    mockGidWidgetHelper = jasmine.createSpyObj('gidWidgetHelper', ['configureWidgetRendering'])
    mockGidGridHelper = jasmine.createSpyObj('gidGridHelper', [
      'getBaseGridOptions',
      'resetGridSorting',
      'handleGridsData',
      'triggerDynamicSizing'
    ])
    fieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', ['getPeerGroupName', 'getPeerGroupN'])
    mockGidGridHelper.getBaseGridOptions.and.returnValue(mockBaseGridOptions)
    mockUiGridTreeBaseService = jasmine.createSpyObj('uiGridTreeBaseService', ['toggleRowTreeState'])
    uiGridConstants = { dataChange: { COLUMN: null } }
    _ = jasmine.createSpyObj('_', ['findWhere'])
    _.findWhere.and.returnValue({})

    target = $componentController('gid', {
      $scope: $scope,
      chartDataApi: mockChartDataApi,
      gidService: mockGidService,
      gidWidgetHelper: mockGidWidgetHelper,
      gidGridHelper: mockGidGridHelper,
      uiGridTreeBaseService: mockUiGridTreeBaseService,
      questions: mockQuestions,
      metrics: mockMetrics,
      fieldPeerGroupService: fieldPeerGroupService,
      uiGridConstants: uiGridConstants,
      widgetState: mockWidgetStates,
      widgetMessage: mockWidgetMessages,
      _: _
    })
    target.$onInit()
  }))

  describe('Constructor', function () {
    describe('always', function () {
      it('should retrieve base gridOptions', function () {
        expect(mockGidGridHelper.getBaseGridOptions).toHaveBeenCalled()
        expect(mockGidGridHelper.getBaseGridOptions.calls.count()).toBe(1)
      })

      it('should make a specific gridOptions copy for incGridOptions', function () {
        expect(target.incGridOptions.columnDefs.length).toBe(7)
        expect(target.incGridOptions.columnDefs[0].displayName).toBe('Type')
      })

      it('should make a specific gridOptions copy for decGridOptions', function () {
        expect(target.decGridOptions.columnDefs.length).toBe(7)
        expect(target.decGridOptions.columnDefs[0].displayName).toBe('Type')
      })
    })

    describe('when widget data retrieved succesfully', function () {
      beforeEach(function () {
        mockGidWidgetHelper.configureWidgetRendering.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe(mockWidgetData.response)
        })
        mockGidGridHelper.handleGridsData.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe(mockWidgetData.response.results)
        })
        mockGidGridHelper.triggerDynamicSizing.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe($scope)
        })
        getChartDataByWidgetId()
      })

      it('should configure widget rendering', function () {
        expect(mockGidWidgetHelper.configureWidgetRendering).toHaveBeenCalled()
        expect(mockGidWidgetHelper.configureWidgetRendering.calls.count()).toBe(1)
      })

      it('should handle grids data', function () {
        expect(mockGidGridHelper.handleGridsData).toHaveBeenCalled()
        expect(mockGidGridHelper.handleGridsData.calls.count()).toBe(1)
      })

      it('should trigger dynamic sizing', function () {
        expect(mockGidGridHelper.triggerDynamicSizing).toHaveBeenCalled()
        expect(mockGidGridHelper.triggerDynamicSizing.calls.count()).toBe(1)
      })

      it('should set no data message on no data returned', function () {
        expect(target.error).toBe(true)
        expect(target.errorMessage).toBe('No surveys have been returned for this timeframe, measure, and/or service.\n\nPlease review your widget settings.')
      })
    })
  })

  describe('$scope.getMetric', function () {
    var actual
    beforeEach(function () {
      target.metric = {}
      actual = $scope.getMetric()
    })
    it('should return vm.metric', function () {
      expect(actual).toBe(target.metric)
    })
  })
})
