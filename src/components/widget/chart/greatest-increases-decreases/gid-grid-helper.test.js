describe('gidGridHelper', function () {
  var target,
    mockViewModel,
    mockData,
    mockGidService,
    mockGidGridItemHelper,
    mockUiGridConstants,
    mockScope

  beforeEach(module('gidModule.grid.helper'))
  beforeEach(module(function ($provide) {
    mockGidService = jasmine.createSpyObj('gidService', ['getSurveyItemType'])
    mockGidGridItemHelper = jasmine.createSpyObj('mockGidGridItemHelper', [
      'formatDataItem',
      'pushItemToGrid'
    ])

    mockUiGridConstants = {
      ASC: 'asc',
      dataChange: {
        COLUMN: 'column'
      }
    }

    mockViewModel = {
      metric: {
        name: 'Mock Metric'
      },
      incGridOptions: {
        data: []
      },
      decGridOptions: {
        data: []
      },
      customTableHeightSet: 0,
      widgetLayout: {
        rowSpan: 0
      }
    }

    mockScope = {}
    $provide.value('gidService', mockGidService)
    $provide.value('gidGridItemHelper', mockGidGridItemHelper)
    $provide.value('uiGridConstants', mockUiGridConstants)
  }))

  beforeEach(inject(function (gidGridHelper) {
    target = gidGridHelper
  }))

  describe('getBaseGridOptions', function () {
    var base
    beforeEach(function () {
      base = target.getBaseGridOptions()
    })
    it('should return function getBaseGridOptions', function () {
      expect(base.category.length).toBe(5)
      expect(base.columnDefs.length).toBe(8)
      expect(base.enableHorizontalScrollbar).toBe(0)
      expect(base.enableVerticalScrollbar).toBe(0)
    })
  })
  describe('handleGridsData()', function () {
    beforeEach(function () {
      mockData = [
        { surveyItemType: 'CahpsMock', surveyItems: [ ] }
      ]
      mockGidService.getSurveyItemType.and.returnValue(42)
      target.handleGridsData(mockViewModel, mockData)
    })
    it('should format and push item to the grids', function () {
      expect(mockGidGridItemHelper.formatDataItem).toHaveBeenCalled()
      expect(mockGidGridItemHelper.formatDataItem.calls.count()).toBe(1)
      expect(mockGidGridItemHelper.pushItemToGrid).toHaveBeenCalled()
      expect(mockGidGridItemHelper.pushItemToGrid.calls.count()).toBe(1)
    })
  })

  describe('triggerDynamicSizing()', function () {
    beforeEach(function () {
      target.triggerDynamicSizing(mockViewModel, mockScope)
    })

    it('should set customTableHeightSet', function () {
      var expectedIncTableHeight = 250
      var expectedDecTableHeight = 190
      expect(mockViewModel.incTableHeightSet).toBe(expectedIncTableHeight)
      expect(mockViewModel.decTableHeightSet).toBe(expectedDecTableHeight)
    })

    it('should set widgetLayout.rowSpan', function () {
      var expectedRowSpan = 18
      expect(mockViewModel.widgetLayout.rowSpan).toBe(expectedRowSpan)
    })
  })

  describe('getRowId()', function () {
    var mockRow
    beforeEach(function () {
      mockRow = {
        id: 42,
        name: 'mockRow'
      }
    })
    it('should return the correct row id', function () {
      var result = target.getRowId(mockRow)
      expect(result).toBe(mockRow.id)
    })
  })
})
