describe('NSAT Engagement Unit Performance Chart Service', function () {

  var widgetScentObjectMock = {
    "benchmark": {
      "id": 10,
      "name": "All U.S. Facilites"
    },
    "units": [{
      "unitId": 10,
      "name": "Adult Critical Care"
    }, {
      "unitId": 20,
      "name": "Adult Medical"
    }, {
      "unitId": 1305,
      "name": "Adult Surgical"
    }],
    "categories": [{
      "surveyItems": [{
        "id": 10,
        "name": "Category1 Survey Item1"
      }, {
        "id": 43,
        "name": "Category1 Survey Item2"
      }],
      "id": 10,
      "name": "Adequacy of Resources & Staffing"
    }, {
      "surveyItems": [{
        "id": 65,
        "name": "Category2 Survey Item1"
      }, {
        "id": 89,
        "name": "Category2 Survey Item2"
      }, {
        "id": 93,
        "name": "Category2 Survey Item3"
      }],
      "id": 19,
      "name": "Professional Development"
    }]
  };

  var unitPerformanceNsatEngagementDataMock = {
    "categories":
      [
        {
          "normScore": { "value": 9, "normId": 10 },
          "unitScores":
            [
              { "value": 7, "unitId": 10, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28 },
              { "value": 5, "unitId": 20, "surveyResponseCount": 10, "surveyRespondentCount": 10, "sumPerformanceScore": 20 },
              { "value": 12, "unitId": 1305, "surveyResponseCount": 24, "surveyRespondentCount": 24, "sumPerformanceScore": 48 }
            ],
          "categoryId": 10,

          "surveyItemScores": [
            {
              "normScore": { "value": 8, "normId": 10 },
              "unitScores":
                [
                  { "value": 15, "unitId": 10, "surveyResponseCount": 30, "surveyRespondentCount": 30, "sumPerformanceScore": 60 },
                  { "value": 14, "unitId": 20, "surveyResponseCount": 28, "surveyRespondentCount": 28, "sumPerformanceScore": 56 },
                  { "value": 11, "unitId": 1305, "surveyResponseCount": 22, "surveyRespondentCount": 22, "sumPerformanceScore": 44 }
                ],
              "surveyItemId": 10
            },
            {
              "normScore": { "value": 5, "normId": 10 },
              "unitScores":
                [
                  { "value": 6, "unitId": 10, "surveyResponseCount": 12, "surveyRespondentCount": 12, "sumPerformanceScore": 24 },
                  { "value": 7, "unitId": 20, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28 },
                  { "value": 9, "unitId": 1305, "surveyResponseCount": 18, "surveyRespondentCount": 18, "sumPerformanceScore": 36 }
                ],
              "surveyItemId": 43
            }
          ]
        },
        {
          "normScore": { "value": 9, "normId": 10 },
          "unitScores":
            [
              { "value": 7, "unitId": 10, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28 },
              { "value": 5, "unitId": 20, "surveyResponseCount": 10, "surveyRespondentCount": 10, "sumPerformanceScore": 20 },
              { "value": 12, "unitId": 1305, "surveyResponseCount": 24, "surveyRespondentCount": 24, "sumPerformanceScore": 48 }
            ],
          "categoryId": 19,

          "surveyItemScores": [
            {
              "normScore": { "value": 10, "normId": 10 },
              "unitScores":
                [
                  { "value": 15, "unitId": 10, "surveyResponseCount": 30, "surveyRespondentCount": 30, "sumPerformanceScore": 60 },
                  { "value": 14, "unitId": 20, "surveyResponseCount": 28, "surveyRespondentCount": 28, "sumPerformanceScore": 56 },
                  { "value": 11, "unitId": 1305, "surveyResponseCount": 22, "surveyRespondentCount": 22, "sumPerformanceScore": 44 }
                ],
              "surveyItemId": 65
            },
            {
              "normScore": { "value": 5, "normId": 10 },
              "unitScores":
                [
                  { "value": 6, "unitId": 10, "surveyResponseCount": 12, "surveyRespondentCount": 12, "sumPerformanceScore": 24 },
                  { "value": 7, "unitId": 20, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28 },
                  { "value": 9, "unitId": 1305, "surveyResponseCount": 18, "surveyRespondentCount": 18, "sumPerformanceScore": 36 }
                ],
              "surveyItemId": 89
            },
            {
              "normScore": { "value": 5, "normId": 10 },
              "unitScores":
                [
                  { "value": 6, "unitId": 10, "surveyResponseCount": 12, "surveyRespondentCount": 12, "sumPerformanceScore": 24 },
                  { "value": 7, "unitId": 20, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28 },
                  { "value": 9, "unitId": 1305, "surveyResponseCount": 18, "surveyRespondentCount": 18, "sumPerformanceScore": 36 }
                ],
              "surveyItemId": 93
            }
          ]
        }
      ],
    "year": 2014
  };

  beforeEach(module('chartUnitPerformanceNsatEngagementModule'));

  beforeEach(inject(function (_chartUnitPerformanceNsatEngagementService_) {
    var chartUnitPerformanceNsatEngagementService = _chartUnitPerformanceNsatEngagementService_;
  }));

  it('map unitIds from units', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getUnitIds(widgetScentObjectMock.units)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getUnitIds(widgetScentObjectMock.units)).toEqual([10, 20, 1305]);
  }));

  it('map categoryIds and surveyItemIds from categories', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getCategories(widgetScentObjectMock.categories)).toBeDefined();

    var result = chartUnitPerformanceNsatEngagementService.getCategories(widgetScentObjectMock.categories);
    var expectedResult = [{
      'CategoryId': 10,
      'SurveyItemIds': [10, 43]
    }, {
      'CategoryId': 19,
      'SurveyItemIds': [65, 89, 93]
    }]
    expect(result).toEqual(expectedResult);
  }));

  it('parse unit performance nsat engagement data', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementData(unitPerformanceNsatEngagementDataMock.categories)).toBeDefined();

    var result = chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementData(unitPerformanceNsatEngagementDataMock.categories);

    var unitScoresDataMock = new Map();
    unitScoresDataMock.set(10, [
      { "value": 7, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28, "categoryId": 10, "drilldown": "u10-10" },
      { "value": 7, "surveyResponseCount": 14, "surveyRespondentCount": 14, "sumPerformanceScore": 28, "categoryId": 19, "drilldown": "u19-10" }]);
    unitScoresDataMock.set(20, [
      { "value": 5, "surveyResponseCount": 10, "surveyRespondentCount": 10, "sumPerformanceScore": 20, "categoryId": 10, "drilldown": "u10-20" },
      { "value": 5, "surveyResponseCount": 10, "surveyRespondentCount": 10, "sumPerformanceScore": 20, "categoryId": 19, "drilldown": "u19-20" }]);
    unitScoresDataMock.set(1305, [
      { "value": 12, "surveyResponseCount": 24, "surveyRespondentCount": 24, "sumPerformanceScore": 48, "categoryId": 10, "drilldown": "u10-1305" },
      { "value": 12, "surveyResponseCount": 24, "surveyRespondentCount": 24, "sumPerformanceScore": 48, "categoryId": 19, "drilldown": "u19-1305" }]);

    var expectedResult = {
      "categoryIds": [10, 19],
      "unitScores": unitScoresDataMock,
      "normScores": [
        { "normId": 10, "value": 9, "categoryId": 10, "drilldown": "p10-10" },
        { "normId": 10, "value": 9, "categoryId": 19, "drilldown": "p19-10" }
      ]
    };

    expect(result.categoryIds).toEqual(expectedResult.categoryIds);
    expect(result.unitScores).toEqual(expectedResult.unitScores);
    expect(result.normScores).toEqual(expectedResult.normScores);
  }));

  it('parse unit performance nsat engagement drilldown data', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementDrilldownData(unitPerformanceNsatEngagementDataMock.categories[0].surveyItemScores)).toBeDefined();

    var result = chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementDrilldownData(unitPerformanceNsatEngagementDataMock.categories[0].surveyItemScores);

    var unitScoresDataMock = new Map();
    unitScoresDataMock.set(10, [
      { "value": 15, "sumPerformanceScore": 60, "surveyResponseCount": 30, "surveyRespondentCount": 30, "surveyItemId": 10, "drilldown": "u10-10" },
      { "value": 6, "sumPerformanceScore": 24, "surveyResponseCount": 12, "surveyRespondentCount": 12, "surveyItemId": 43, "drilldown": "u43-10" }]);
    unitScoresDataMock.set(20, [
      { "value": 14, "sumPerformanceScore": 56, "surveyResponseCount": 28, "surveyRespondentCount": 28, "surveyItemId": 10, "drilldown": "u10-20" },
      { "value": 7, "sumPerformanceScore": 28, "surveyResponseCount": 14, "surveyRespondentCount": 14, "surveyItemId": 43, "drilldown": "u43-20" }]);
    unitScoresDataMock.set(1305, [
      { "value": 11, "sumPerformanceScore": 44, "surveyResponseCount": 22, "surveyRespondentCount": 22, "surveyItemId": 10, "drilldown": "u10-1305" },
      { "value": 9, "sumPerformanceScore": 36, "surveyResponseCount": 18, "surveyRespondentCount": 18, "surveyItemId": 43, "drilldown": "u43-1305" }]);

    var expectedResult = {
      "surveyItemIds": [10, 43],
      "unitScores": unitScoresDataMock,
      "normScores": [
        { "normId": 10, "value": 8, "surveyItemId": 10, "drilldown": "p10-10" },
        { "normId": 10, "value": 5, "surveyItemId": 43, "drilldown": "p43-10" }
      ]
    };

    expect(result.surveyItemIds).toEqual(expectedResult.surveyItemIds);
    expect(result.unitScores).toEqual(expectedResult.unitScores);
    expect(result.normScores).toEqual(expectedResult.normScores);
  }));

  it('get unit label from units', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var unitId = 1305;

    expect(chartUnitPerformanceNsatEngagementService.getUnitNameById(widgetScentObjectMock.units, unitId)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getUnitNameById(widgetScentObjectMock.units, unitId)).toEqual('Adult Surgical');
  }));

  it('get norm label from norms', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var normId = 10;

    expect(chartUnitPerformanceNsatEngagementService.getNormNameById(widgetScentObjectMock.benchmark, normId)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getNormNameById(widgetScentObjectMock.benchmark, normId)).toEqual('All U.S. Facilites');
  }));

  it('get category label categories', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var categoryId = 19;

    expect(chartUnitPerformanceNsatEngagementService.getCategoryNameById(widgetScentObjectMock.categories, categoryId)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getCategoryNameById(widgetScentObjectMock.categories, categoryId)).toEqual('Professional Development');
  }));

  it('get surveyItem label from categ', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var categoryId = 19, surveyItemId = 89;

    expect(chartUnitPerformanceNsatEngagementService.getSurveyItemNameById(widgetScentObjectMock.categories, categoryId, surveyItemId)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getSurveyItemNameById(widgetScentObjectMock.categories, categoryId, surveyItemId)).toEqual('Category2 Survey Item2');
  }));

  it('map category names from categories by categoryIds array', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var categoryIds = [19, 10];

    expect(chartUnitPerformanceNsatEngagementService.getCategoryNames(widgetScentObjectMock.categories, categoryIds)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getCategoryNames(widgetScentObjectMock.categories, categoryIds)).toEqual(['Professional Development', 'Adequacy of Resources & Staffing']);
  }));

  it('map surveyItem names from categories by categoryId and surveyItemIds array', inject(function (chartUnitPerformanceNsatEngagementService) {
    expect(chartUnitPerformanceNsatEngagementService).toBeDefined();

    var categoryId = 19, surveyItemIds = [89, 65];

    expect(chartUnitPerformanceNsatEngagementService.getSurveyItemNames(widgetScentObjectMock.categories, categoryId, surveyItemIds)).toBeDefined();
    expect(chartUnitPerformanceNsatEngagementService.getSurveyItemNames(widgetScentObjectMock.categories, categoryId, surveyItemIds)).toEqual(['Category2 Survey Item2', 'Category2 Survey Item1']);
  }));
});