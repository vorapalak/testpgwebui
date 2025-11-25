describe('summaryDataTableGridHelper', function () {
  var target,
    viewModel,
    mockData,
    mockSummaryDataTableService,
    mockSummaryDataTableGridItemHelper,
    mockUiGridConstants

  beforeEach(module('summaryDataTableModule.grid.helper'))
  beforeEach(module(function ($provide) {
    mockSummaryDataTableService = jasmine.createSpyObj('summaryDataTableService', ['isCahpsGlobal'])
    mockSummaryDataTableGridItemHelper = jasmine.createSpyObj('summaryDataTableGridItemHelper', [
      'formatDataItem',
      'pushItemToGrid'
    ])
    mockUiGridConstants = {
      ASC: 'asc',
      dataChange: {
        COLUMN: 'column'
      }
    }
    viewModel = {}
    $provide.value('summaryDataTableService', mockSummaryDataTableService)
    $provide.value('summaryDataTableGridItemHelper', mockSummaryDataTableGridItemHelper)
    $provide.value('uiGridConstants', mockUiGridConstants)
  }))

  beforeEach(inject(function (summaryDataTableGridHelper) {
    target = summaryDataTableGridHelper
  }))

  describe('handleGridsData()', function () {
    describe('when gridItem surveyItemType is CAHPS Global', function () {
      beforeEach(function () {
        mockData = [
          { surveyItemType: 'CahpsMock', surveyItems: [ ] }
        ]
        mockSummaryDataTableService.isCahpsGlobal.and.returnValue(true)
        target.handleGridsData(viewModel, mockData)
      })
      it('should not format and push item to the grids', function () {
        expect(mockSummaryDataTableService.isCahpsGlobal).toHaveBeenCalled()
        expect(mockSummaryDataTableService.isCahpsGlobal.calls.count()).toBe(1)
        expect(mockSummaryDataTableGridItemHelper.formatDataItem).toHaveBeenCalled()
        expect(mockSummaryDataTableGridItemHelper.formatDataItem.calls.count()).toBe(1)
        expect(mockSummaryDataTableGridItemHelper.pushItemToGrid).not.toHaveBeenCalled()
      })
    })

    describe('when gridItem surveyItemType is not CAHPS Global', function () {
      beforeEach(function () {
        mockData = [
          { surveyItemType: 'CahpsMock', surveyItems: [ {}, {} ] },
          { surveyItemType: 'PgMock', surveyItems: [ {}, {} ] }
        ]
        mockSummaryDataTableService.isCahpsGlobal.and.returnValue(false)
        target.handleGridsData(viewModel, mockData)
      })
      it('should format and push items to the grids', function () {
        expect(mockSummaryDataTableService.isCahpsGlobal).toHaveBeenCalled()
        expect(mockSummaryDataTableService.isCahpsGlobal.calls.count()).toBe(2)
        expect(mockSummaryDataTableGridItemHelper.formatDataItem).toHaveBeenCalled()
        expect(mockSummaryDataTableGridItemHelper.formatDataItem.calls.count()).toBe(6)
        expect(mockSummaryDataTableGridItemHelper.pushItemToGrid).toHaveBeenCalled()
        expect(mockSummaryDataTableGridItemHelper.pushItemToGrid.calls.count()).toBe(6)
      })
    })

    describe('resetGridSorting()', function () {
      var mockGridObj,
        mockCoreObj,
        mockGridOptions

      beforeEach(function () {
        mockGridObj = jasmine.createSpyObj('grid', ['sortColumn'])
        mockCoreObj = jasmine.createSpyObj('core', ['notifyDataChange'])
        var mockGridApi = {
          grid: mockGridObj,
          core: mockCoreObj
        }
        mockGridOptions = { columnDefs: [ { } ] }
        mockGridObj.sortColumn.and.callFake(function () {
          expect(arguments[0]).toBe(mockGridOptions.columnDefs[0])
          expect(arguments[1]).toEqual(mockUiGridConstants.ASC)
        })
        mockCoreObj.notifyDataChange.and.callFake(function () {
          expect(arguments[0]).toEqual(mockUiGridConstants.dataChange.COLUMN)
        })
        target.resetGridSorting(mockGridApi, mockGridOptions)
      })

      it('should reset grid sorting of all columns', function () {
        expect(mockGridObj.sortColumn).toHaveBeenCalled()
        expect(mockCoreObj.notifyDataChange).toHaveBeenCalled()
        expect(mockGridOptions.columnDefs[0].sort).toEqual({})
      })
    })
  })
})
