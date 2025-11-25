describe('gidGridItemHelper', function () {
  var target,
    viewModel,
    mockDataItem,
    mockGidService,
    mockQuestions

  beforeEach(module('gidModule.griditem.helper'))
  beforeEach(module(function ($provide) {
    mockGidService = jasmine.createSpyObj('gidService', [
      'getSurveyItemType',
      'formatQuestionText'
    ])
    // mockQuestions = jasmine.createSpyObj('questions', ['isPG', 'isCahps'])
    viewModel = {
      // isCustomDate: null,
      // metric: null,
      // pgItemParentCount: null,
      // cahpsItemParentCount: null,
      metric: {
        name: 'Mock Metric'
      },
      incGridOptions: { data: [] },
      decGridOptions: { data: [] }
    }
    mockDataItem = {
      surveyItemTypeId: 7,
      reportName: 'mockReportName',
      startYear: 1942,
      endYear: 1943,
      startMonth: 12,
      endMonth: 1,
      startScore: 84,
      endScore: 42,
      scoreChange: 42
    }
    $provide.value('gidService', mockGidService)
    $provide.value('questions', mockQuestions)
  }))

  beforeEach(inject(function (gidGridItemHelper) {
    target = gidGridItemHelper
  }))

  describe('formatDataItem()', function () {
    var mockSurveyItemType = 'CAHPS'
    var mockReportName = 'Mock Question Text'
    var mockDataValues = {
      surveyItemTypeId: 7,
      startYear: 1942,
      endYear: 1943,
      startMonth: 12,
      endMonth: 1,
      startScore: 84,
      endScore: 42,
      scoreChange: 42
    }

    // var expectedChildrenCount = 0
    var actual
    beforeEach(function () {
      mockGidService.getSurveyItemType.and.returnValue(mockSurveyItemType)
      mockGidService.formatQuestionText.and.returnValue(mockReportName)
      actual = target.formatDataItem(viewModel, mockDataItem)
    })

    it('should retrieve data from service and build corresponding object', function () {
      expect(actual.surveyItem).toBe(mockReportName)
      expect(actual.surveyItemType).toBe(mockSurveyItemType)
      expect(actual.startYear).toBe(mockDataValues.startYear)
      expect(actual.endYear).toBe(mockDataValues.endYear)
      expect(actual.startMonth).toBe(mockDataValues.startMonth)
      expect(actual.endMonth).toBe(mockDataValues.endMonth)
      expect(actual.startScore).toBe(mockDataValues.startScore)
      expect(actual.endScore).toBe(mockDataValues.endScore)
    })
  })

  describe('pushItemToGrid()', function () {
    var mockGridItem = mockDataItem

    beforeEach(function () {
      viewModel.incGridOptions.data = []
      target.pushItemToGrid(viewModel, mockGridItem)
    })

    it('should push item to incGridOptions', function () {
      expect(viewModel.incGridOptions.data.length).toBe(1)
    })

    it('should push items to decGridOptions when incGridOptions is full', function () {
      for (var i = 0; i < 5; i++) {
        target.pushItemToGrid(viewModel, mockGridItem)
      }
      expect(viewModel.incGridOptions.data.length).toBe(5)
      expect(viewModel.decGridOptions.data.length).toBe(1)
    })
  })
})
