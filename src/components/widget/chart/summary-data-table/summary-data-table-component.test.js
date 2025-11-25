describe('chart.summaryDataTable.component', function () {
  var target,
    $scope,
    mockUiGridTreeBaseService,
    mockChartTreeviewDataApi,
    mockSummaryDataTableService,
    mockSummaryDataTableWidgetHelper,
    mockSummaryDataTableGridHelper,
    mockQuestions,
    mockMetrics,
    mockApigetTreeviewDataById,
    getWidgetDataApiCallback,
    mockWidgetData,
    mockBaseGridOptions,
    fieldPeerGroupService,
    widgetState,
    widgetMessage,
    finallyCallback

  beforeEach(module('chart.summaryDataTable.component'))
  beforeEach(inject(function ($rootScope, $componentController) {
    mockWidgetData = {
      response: {
        widgetDetail: {},
        treeResults: []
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
      columnDefs: [
        { displayName: null },
        { displayName: null },
        { displayName: null },
        { displayName: null },
        { displayName: null }
      ]
    }
    mockQuestions = jasmine.createSpyObj('questions', ['isPG', 'isCahps'])
    mockSummaryDataTableService = jasmine.createSpyObj('summaryDataTableService', ['calculateEndState'])
    $scope = $rootScope.$new()
    mockChartTreeviewDataApi = jasmine.createSpyObj('chartTreeviewDataApi', ['getTreeviewDataById'])
    mockApigetTreeviewDataById = {
      $promise: jasmine.createSpyObj('$promise', ['then'])
    }
    mockApigetTreeviewDataById.$promise.then.and.callFake(function (callback) {
      getWidgetDataApiCallback = callback.bind(this, mockWidgetData)
      return {
        finally: function (cb) {
          finallyCallback = cb
        }
      }
    })
    mockChartTreeviewDataApi.getTreeviewDataById.and.returnValue(mockApigetTreeviewDataById)
    mockSummaryDataTableWidgetHelper = jasmine.createSpyObj('summaryDataTableWidgetHelper', ['configureWidgetRendering'])
    mockSummaryDataTableGridHelper = jasmine.createSpyObj('summaryDataTableGridHelper', [
      'getBaseGridOptions',
      'resetGridSorting',
      'handleGridsData',
      'triggerDynamicSizing'
    ])
    fieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', ['getPeerGroupName', 'getPeerGroupN'])
    mockSummaryDataTableGridHelper.getBaseGridOptions.and.returnValue(mockBaseGridOptions)
    mockUiGridTreeBaseService = jasmine.createSpyObj('uiGridTreeBaseService', ['toggleRowTreeState'])
    widgetState = jasmine.createSpyObj('widgetState', ['isError'])
    widgetMessage = jasmine.createSpyObj('widgetMessage', ['get'])
    target = $componentController('chartSummaryDataTable', {
      $scope: $scope,
      chartTreeviewDataApi: mockChartTreeviewDataApi,
      summaryDataTableService: mockSummaryDataTableService,
      summaryDataTableWidgetHelper: mockSummaryDataTableWidgetHelper,
      summaryDataTableGridHelper: mockSummaryDataTableGridHelper,
      uiGridTreeBaseService: mockUiGridTreeBaseService,
      questions: mockQuestions,
      metrics: mockMetrics,
      fieldPeerGroupService: fieldPeerGroupService,
      widgetState: widgetState,
      widgetMessage: widgetMessage
    })
    target.$onInit()
    }))

  describe('when initializing', function () {
    describe('always', function () {
      it('should retrieve base gridOptions', function () {
        expect(mockSummaryDataTableGridHelper.getBaseGridOptions).toHaveBeenCalled()
        expect(mockSummaryDataTableGridHelper.getBaseGridOptions.calls.count()).toBe(1)
      })

      it('should make a specific gridOptions copy for pgItems', function () {
        expect(target.pgGridOptions.columnDefs.length).toBe(5)
        expect(target.pgGridOptions.columnDefs[0].displayName).toBe('PG SECTIONS & QUESTIONS')
      })

      it('should make a specific gridOptions copy for cahpsItems', function () {
        expect(target.cahpsGridOptions.columnDefs.length).toBe(5)
        expect(target.cahpsGridOptions.columnDefs[0].displayName).toBe('CAHPS DOMAINS & QUESTIONS')
      })
    })

    describe('when widget data retrived succesfully', function () {
      beforeEach(function () {
        mockSummaryDataTableWidgetHelper.configureWidgetRendering.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe(mockWidgetData.response)
        })
        mockSummaryDataTableGridHelper.handleGridsData.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe(mockWidgetData.response.treeResults)
        })
        mockSummaryDataTableGridHelper.triggerDynamicSizing.and.callFake(function () {
          expect(arguments[0]).toBe(target)
          expect(arguments[1]).toBe($scope)
        })
        getWidgetDataApiCallback()
      })

      it('should configure widget rendering', function () {
        expect(mockSummaryDataTableWidgetHelper.configureWidgetRendering).toHaveBeenCalled()
        expect(mockSummaryDataTableWidgetHelper.configureWidgetRendering.calls.count()).toBe(1)
      })

      it('should handle grids data', function () {
        expect(mockSummaryDataTableGridHelper.handleGridsData).toHaveBeenCalled()
        expect(mockSummaryDataTableGridHelper.handleGridsData.calls.count()).toBe(1)
      })

      it('should trigger dynamic sizing', function () {
        expect(mockSummaryDataTableGridHelper.triggerDynamicSizing).toHaveBeenCalled()
        expect(mockSummaryDataTableGridHelper.triggerDynamicSizing.calls.count()).toBe(1)
      })
    })
  })

  describe('when widget data request completes', function () {
    var endState = {state: {}, data: {}}

    beforeEach(function () {
      mockSummaryDataTableService.calculateEndState.and.returnValue(endState)
    })

    describe('and is an error state', function () {
      var errorMessage = {}

      beforeEach(function () {
        widgetState.isError.and.returnValue(true)
        widgetMessage.get.and.returnValue(errorMessage)
        finallyCallback()
      })

      it('should set error message based on endState', function () {
        expect(mockSummaryDataTableService.calculateEndState).toHaveBeenCalledWith(target)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(widgetMessage.get).toHaveBeenCalledWith(endState.state, endState.data)
        expect(target.errorMessage).toBe(errorMessage)
      })
    })

    describe('and is NOT an error state', function () {
      beforeEach(function () {
        widgetState.isError.and.returnValue(false)
        finallyCallback()
      })

      it('should NOT set error message', function () {
        expect(mockSummaryDataTableService.calculateEndState).toHaveBeenCalledWith(target)
        expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
        expect(target.errorMessage).toBe(null)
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

  describe('$scope.getMetricTemplate', function () {
    describe('when metric type is TopBoxScore', function () {
      it('should return the corresponding metric template', function () {
        mockMetrics.isTopBoxScore.and.returnValue(true)
        var actual = $scope.getMetricTemplate()
        expect(actual).toBe('TOP BOX SCORE')
      })
    })
    describe('when metric type is TopBoxRank', function () {
      it('should return the corresponding metric template', function () {
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isTopBoxRank.and.returnValue(true)
        var actual = $scope.getMetricTemplate()
        expect(actual).toBe('TOP BOX RANK')
      })
    })
    describe('when metric type is MeanScore', function () {
      it('should return the corresponding metric template', function () {
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isTopBoxRank.and.returnValue(false)
        mockMetrics.isMeanScore.and.returnValue(true)
        var actual = $scope.getMetricTemplate()
        expect(actual).toBe('MEAN SCORE')
      })
    })
    describe('when metric type is MeanRank', function () {
      it('should return the corresponding metric template', function () {
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isTopBoxRank.and.returnValue(false)
        mockMetrics.isMeanScore.and.returnValue(false)
        mockMetrics.isMeanRank.and.returnValue(true)
        var actual = $scope.getMetricTemplate()
        expect(actual).toBe('MEAN RANK')
      })
    })
  })

  describe('$scope.toggleRow', function () {
    var mockGrid = { }
    var mockRow = { entity: { type: 'mockType' } }
    var mockEvt = { }
    beforeEach(function () {
      mockUiGridTreeBaseService.toggleRowTreeState.and.callFake(function () {
        expect(arguments[0]).toBe(mockGrid)
        expect(arguments[1]).toBe(mockRow)
        expect(arguments[2]).toBe(mockEvt)
      })
    })
    describe('when PG surveyItem', function () {
      it('should call uiGridTreeBaseService.toggleRowTreeState for pgGrid', function () {
        target.pgGridApi = { grid: mockGrid }
        mockQuestions.isPG.and.returnValue(true)
        $scope.toggleRow(mockRow, mockEvt)
        expect(mockUiGridTreeBaseService.toggleRowTreeState).toHaveBeenCalled()
        expect(mockUiGridTreeBaseService.toggleRowTreeState.calls.count()).toBe(1)
      })
    })
    describe('when Cahps surveyItem', function () {
      it('should call uiGridTreeBaseService.toggleRowTreeState forCahpsGrid', function () {
        target.cahpsGridApi = { grid: mockGrid }
        mockQuestions.isPG.and.returnValue(false)
        mockQuestions.isCahps.and.returnValue(true)
        $scope.toggleRow(mockRow, mockEvt)
        expect(mockUiGridTreeBaseService.toggleRowTreeState).toHaveBeenCalled()
        expect(mockUiGridTreeBaseService.toggleRowTreeState.calls.count()).toBe(1)
      })
    })
  })

  describe('vm.cahpsGridOptions.onRegisterApi', function () {
    var mockGridApi = { }
    it('should set the given parameter into vm.cahpsGridApi', function () {
      target.cahpsGridOptions.onRegisterApi(mockGridApi)
      expect(target.cahpsGridApi).toBe(mockGridApi)
    })
  })

  describe('vm.pgGridOptions.onRegisterApi', function () {
    var mockGridApi = { }
    it('should set the given parameter into vm.pgGridApi', function () {
      target.pgGridOptions.onRegisterApi(mockGridApi)
      expect(target.pgGridApi).toBe(mockGridApi)
    })
  })

  describe('vm.resetAllSorting', function () {
    beforeEach(function () {
      target.resetAllSorting()
    })

    it('should reset grid sorting for pgGrid and cahpsGrid', function () {
      expect(mockSummaryDataTableGridHelper.resetGridSorting).toHaveBeenCalled()
      expect(mockSummaryDataTableGridHelper.resetGridSorting.calls.count()).toBe(2)
    })
  })

  describe('$scope.getPeerGroupName', function () {
    var valueAssert
    describe('with invalid data', function () {
      beforeEach(function () {
        mockMetrics.isRank.and.returnValue(false)
        valueAssert = $scope.getPeerGroupName(null)
      })
      it('should return empty string', function () {
        expect(valueAssert).toBe('')
      })
    })
    describe('with valid data', function () {
      beforeEach(function () {
        target.peerGroupInfo = {name: 'Not Applicable'}
        mockMetrics.isRank.and.returnValue(true)
        fieldPeerGroupService.getPeerGroupName.and.returnValue('Not Applicable')
        valueAssert = $scope.getPeerGroupName()
      })
      it('should return peergroup name', function () {
        expect(valueAssert).toBe('Not Applicable')
        expect(fieldPeerGroupService.getPeerGroupName).toHaveBeenCalledWith(target.peerGroupInfo, true)
      })
    })
  })
  describe('$scope.getPeerGroupN', function () {
    var valueAssert
    describe('with invalid data', function () {
      beforeEach(function () {
        mockMetrics.isRank.and.returnValue(false)
        valueAssert = $scope.getPeerGroupN(null)
      })
      it('should return empty string', function () {
        expect(valueAssert).toBe('')
      })
    })
    describe('with valid data', function () {
      beforeEach(function () {
        target.peerGroupNdata = {getPeerGroupN: 'N>7'}
        mockMetrics.isRank.and.returnValue(true)
        fieldPeerGroupService.getPeerGroupN.and.returnValue('N>7')
        valueAssert = $scope.getPeerGroupN('currentValue')
      })
      it('should return peerGroupN', function () {
        expect(valueAssert).toBe('N>7')
        expect(fieldPeerGroupService.getPeerGroupN).toHaveBeenCalledWith('currentValue', target.peerGroupNdata, target.isCustomDate)
      })
    })
  })
})
