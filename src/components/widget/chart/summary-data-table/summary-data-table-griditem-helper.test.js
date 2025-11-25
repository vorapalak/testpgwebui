describe('summaryDataTableGridItemHelper', function () {
  var target,
    viewModel,
    mockDataItem,
    mockSummaryDataTableService,
    mockQuestions

  beforeEach(module('summaryDataTableModule.griditem.helper'))
  beforeEach(module(function ($provide) {
    mockSummaryDataTableService = jasmine.createSpyObj('summaryDataTableService', [
      'getDataRange',
      'getTreeLevel',
      'isPgOverall',
      'isSectionOrDomain',
      'getReportName',
      'calculateDataValues'
    ])
    mockQuestions = jasmine.createSpyObj('questions', ['isPG', 'isCahps'])
    viewModel = {
      isCustomDate: null,
      metric: null,
      pgItemParentCount: null,
      cahpsItemParentCount: null,
      pgGridOptions: { data: [] },
      cahpsGridOptions: { data: [] }
    }
    mockDataItem = [ { surveyItemType: 'typeMock', surveyItems: [ ] } ]
    $provide.value('summaryDataTableService', mockSummaryDataTableService)
    $provide.value('questions', mockQuestions)
  }))

  beforeEach(inject(function (summaryDataTableGridItemHelper) {
    target = summaryDataTableGridItemHelper
  }))

  describe('formatDataItem()', function () {
    var mockDataRange = 'mockDataRange'
    var mockTreeLevel = 1
    var mockIsPgOverall = false
    var mockIsSectionOrDomain = false
    var mockReportName = 'mockReportName'
    var mockDataValues = {
      nValue: 50,
      previous: 10,
      current: 20,
      delta: 10
    }
    var expectedChildrenCount = 0
    var actual
    beforeEach(function () {
      mockSummaryDataTableService.getDataRange.and.returnValue(mockDataRange)
      mockSummaryDataTableService.getTreeLevel.and.returnValue(mockTreeLevel)
      mockSummaryDataTableService.isPgOverall.and.returnValue(mockIsPgOverall)
      mockSummaryDataTableService.isSectionOrDomain.and.returnValue(mockIsSectionOrDomain)
      mockSummaryDataTableService.getReportName.and.returnValue(mockReportName)
      mockSummaryDataTableService.calculateDataValues.and.returnValue(mockDataValues)
      actual = target.formatDataItem(viewModel, mockDataItem)
    })

    it('should retrive data from service and build corresponding object', function () {
      expect(actual.surveyItem).toBe(mockReportName)
      expect(actual.nValue).toBe(mockDataValues.nValue)
      expect(actual.previousValue).toBe(mockDataValues.previous)
      expect(actual.currentValue).toBe(mockDataValues.current)
      expect(actual.delta).toBe(mockDataValues.delta)
      expect(actual.$$treeLevel).toBe(mockTreeLevel)
      expect(actual.type).toBe(mockDataItem.surveyItemType)
      expect(actual.isPgOverall).toBe(mockIsPgOverall)
      expect(actual.isSection).toBe(mockIsSectionOrDomain)
      expect(actual.childrenCount).toBe(expectedChildrenCount)
    })
  })

  describe('pushItemToGrid()', function () {
    var mockGridItem = { }
    describe('when gridItem type is PG', function () {
      beforeEach(function () {
        mockQuestions.isPG.and.returnValue(true)
      })

      describe('when there is not a defined tree level', function () {
        beforeEach(function () {
          viewModel.pgItemParentCount = 0
          mockGridItem['$$treeLevel'] = null
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should increment pgItemParentCount', function () {
          expect(viewModel.pgItemParentCount).toBe(1)
        })
      })

      describe('when there is a defined tree level', function () {
        beforeEach(function () {
          viewModel.pgItemParentCount = 0
          mockGridItem.$$treeLevel = 1
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should not increment pgItemParentCount', function () {
          expect(viewModel.pgItemParentCount).toBe(0)
        })
      })

      describe('always', function () {
        beforeEach(function () {
          viewModel.pgGridOptions.data = []
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should push gridItem to pgGridOptions.data', function () {
          expect(viewModel.pgGridOptions.data[0]).toBe(mockGridItem)
          expect(viewModel.pgGridOptions.data.length).toBe(1)
        })
      })
    })

    describe('when gridItem type is Cahps', function () {
      beforeEach(function () {
        mockQuestions.isPG.and.returnValue(false)
        mockQuestions.isCahps.and.returnValue(true)
      })

      describe('when there is not a defined tree level', function () {
        beforeEach(function () {
          viewModel.cahpsItemParentCount = 0
          mockGridItem['$$treeLevel'] = null
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should increment cahpsItemParentCount', function () {
          expect(viewModel.cahpsItemParentCount).toBe(1)
        })
      })

      describe('when there is a defined tree level', function () {
        beforeEach(function () {
          viewModel.cahpsItemParentCount = 0
          mockGridItem.$$treeLevel = 1
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should not increment cahpsItemParentCount', function () {
          expect(viewModel.cahpsItemParentCount).toBe(0)
        })
      })

      describe('always', function () {
        beforeEach(function () {
          viewModel.cahpsGridOptions.data = []
          target.pushItemToGrid(viewModel, mockGridItem)
        })
        it('should push gridItem to cahpsGridOptions.data', function () {
          expect(viewModel.cahpsGridOptions.data[0]).toBe(mockGridItem)
          expect(viewModel.cahpsGridOptions.data.length).toBe(1)
        })
      })
    })
  })
})
