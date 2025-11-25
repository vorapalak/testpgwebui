'use strict';

angular.module('chartUnitPerformanceNsatEngagementModule').factory('chartUnitPerformanceNsatEngagementService', [function() {
  var chartUnitPerformanceNsatEngagementService = {};

  chartUnitPerformanceNsatEngagementService.getCategories = function(nsatEngagementCategories) {
    return getCategories(nsatEngagementCategories);
  };

  chartUnitPerformanceNsatEngagementService.getUnitIds = function(nsatEngagementUnits) {
    return getUnitIds(nsatEngagementUnits);
  };

  chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementData = function(categories) {
    return parseUnitPerformanceNsatEngagementData(categories);
  };

  chartUnitPerformanceNsatEngagementService.parseUnitPerformanceNsatEngagementDrilldownData = function(surveyItemScores) {
    return parseUnitPerformanceNsatEngagementDrilldownData(surveyItemScores);
  };

  chartUnitPerformanceNsatEngagementService.getUnitNameById = function(nsatEngagementUnits, unitId) {
    return getUnitNameById(nsatEngagementUnits, unitId);
  };

  chartUnitPerformanceNsatEngagementService.getNormNameById = function(nsatEngagementNorm, normId) {
    return getNormNameById(nsatEngagementNorm, normId);
  };

  chartUnitPerformanceNsatEngagementService.getCategoryNameById = function(nsatEngagementCategories, categoryId) {
    return getCategoryNameById(nsatEngagementCategories, categoryId);
  };

  chartUnitPerformanceNsatEngagementService.getSurveyItemNameById = function(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemId) {
    return getSurveyItemNameById(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemId);
  };

  chartUnitPerformanceNsatEngagementService.getCategoryNames = function(nsatEngagementCategories, nsatEngagementCategoryIds) {
    return getCategoryNames(nsatEngagementCategories, nsatEngagementCategoryIds);
  };

  chartUnitPerformanceNsatEngagementService.getSurveyItemNames = function(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemIds) {
    return getSurveyItemNames(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemIds);
  };

  function getCategories(nsatEngagementCategories){
    var categories = [];

    _.each(nsatEngagementCategories, function(nsatEngagementCategory){

      var surveyItemIds = [];
      var surveyItems = nsatEngagementCategory.surveyItems;

      if (surveyItems !== undefined && surveyItems !== null &&
        Array.isArray(surveyItems) && surveyItems.length > 0)
      {
        surveyItemIds =  nsatEngagementCategory.surveyItems.map(function(surveyItem){
          return surveyItem.id;
        });
      }

      categories.push({
        'CategoryId'    : nsatEngagementCategory.id,
        'SurveyItemIds' : surveyItemIds
      });

    });

    return categories;
  };

  function getUnitIds(nsatEngagementUnits){
    var unitIds = nsatEngagementUnits.map(function(unit){
      return unit.unitId;
    });
    return unitIds;
  };

  function parseUnitPerformanceNsatEngagementData(categories) {
    var categoryIds = [];
    var unitScores = new Map();
    var normScores = [];
    _.each(categories, function(category) {
      categoryIds.push(category.categoryId);
      normScores.push({
        'normId': category.normScore.normId,
        'value': category.normScore.value,
        'categoryId': category.categoryId,
        'drilldown': 'p' + category.categoryId + '-' + category.normScore.normId
      });
      _.each(category.unitScores, function(unitscore) {
        if (unitScores.get(unitscore.unitId) === undefined) {
          var scores = [];
          scores.push({
            'value': unitscore.value,
            'sumPerformanceScore': unitscore.sumPerformanceScore,
            'surveyResponseCount': unitscore.surveyResponseCount,
            'surveyRespondentCount': unitscore.surveyRespondentCount,            
            'categoryId': category.categoryId,
            'drilldown': 'u' + category.categoryId + '-' + unitscore.unitId
          });
          unitScores.set(unitscore.unitId, scores);
        } else {
          var scores = unitScores.get(unitscore.unitId);
          scores.push({
            'value': unitscore.value,
            'sumPerformanceScore': unitscore.sumPerformanceScore,
            'surveyResponseCount': unitscore.surveyResponseCount,
            'surveyRespondentCount': unitscore.surveyRespondentCount,
            'categoryId': category.categoryId,
            'drilldown': 'u' + category.categoryId + '-' + unitscore.unitId
          });
          unitScores.set(unitscore.unitId, scores);
        }
      });
    });
    return {
      "categoryIds": categoryIds,
      "unitScores": unitScores,
      "normScores": normScores
    };
  };

  function parseUnitPerformanceNsatEngagementDrilldownData(surveyItemScores) {
    var surveyItemIds = [];
    var unitScores = new Map();
    var normScores = [];
    _.each(surveyItemScores, function(surveyItemScore) {
      surveyItemIds.push(surveyItemScore.surveyItemId);
      normScores.push({
        'normId': surveyItemScore.normScore.normId,
        'value': surveyItemScore.normScore.value,
        'surveyItemId': surveyItemScore.surveyItemId,
        'drilldown': 'p' + surveyItemScore.surveyItemId + '-' + surveyItemScore.normScore.normId
      });
      _.each(surveyItemScore.unitScores, function(unitscore) {
        if (unitScores.get(unitscore.unitId) === undefined) {
          var scores = [];
          scores.push({
            'value': unitscore.value,
            'sumPerformanceScore': unitscore.sumPerformanceScore,
            'surveyResponseCount': unitscore.surveyResponseCount,
            'surveyRespondentCount': unitscore.surveyRespondentCount,
            'surveyItemId': surveyItemScore.surveyItemId,
            'drilldown': 'u' + surveyItemScore.surveyItemId + '-' + unitscore.unitId
          });
          unitScores.set(unitscore.unitId, scores);
        } else {
          var scores = unitScores.get(unitscore.unitId);
          scores.push({
            'value': unitscore.value,
            'sumPerformanceScore': unitscore.sumPerformanceScore,
            'surveyResponseCount': unitscore.surveyResponseCount,
            'surveyRespondentCount': unitscore.surveyRespondentCount,            
            'surveyItemId': surveyItemScore.surveyItemId,
            'drilldown': 'u' + surveyItemScore.surveyItemId + '-' + unitscore.unitId
          });
          unitScores.set(unitscore.unitId, scores);
        }
      });
    });
    return {
      "surveyItemIds": surveyItemIds,
      "unitScores": unitScores,
      "normScores": normScores
    };
  };

  function getUnitNameById(nsatEngagementUnits, unitId) {
    var unitName = '';

    if (Array.isArray(nsatEngagementUnits) && nsatEngagementUnits.length > 0 &&
      unitId !== undefined) {
      var unit = _.find(nsatEngagementUnits, { "unitId": unitId });
      if (unit !== undefined && unit !== null) {
        unitName = unit.name;
      }
    }

    return unitName;
  };

  function getNormNameById(nsatEngagementNorm, normId) {
    var normName = '';
    if (nsatEngagementNorm !== undefined || nsatEngagementNorm !== null) {
      normName = nsatEngagementNorm.name
    }
    return normName;
  };

  function getCategoryNameById(nsatEngagementCategories, nsatEngagementCategoryId) {
    var categoryName = '';

    if (Array.isArray(nsatEngagementCategories) && nsatEngagementCategories.length > 0 &&
      nsatEngagementCategoryId !== undefined) {
      var category = _.find(nsatEngagementCategories, { "id": nsatEngagementCategoryId });
      if (category !== undefined && category !== null) {
        categoryName = category.name;
      }
    }

    return categoryName;
  };

  function getSurveyItemNameById(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemId) {
    var surveyItemName = '';

    if (Array.isArray(nsatEngagementCategories) && nsatEngagementCategories.length > 0 &&
      nsatEngagementCategoryId !== undefined && nsatEngagementSurveyItemId !== undefined) {
      var category = _.find(nsatEngagementCategories, { "id": nsatEngagementCategoryId });

      if (category !== undefined && category !== null) {
        var surveyItem = _.find(category.surveyItems, { "id": nsatEngagementSurveyItemId });

        if (surveyItem !== undefined && surveyItem !== null) {
          surveyItemName = surveyItem.name;
        }
      }
    }

    return surveyItemName;
  };

  function getCategoryNames(nsatEngagementCategories, nsatEngagementCategoryIds) {
    var categoryNames = [];

    if (Array.isArray(nsatEngagementCategories) && nsatEngagementCategories.length > 0 &&
      Array.isArray(nsatEngagementCategoryIds) && nsatEngagementCategoryIds.length > 0) {
      for (var i = 0; i < nsatEngagementCategoryIds.length; i++) {
        var category = _.find(nsatEngagementCategories, { "id": nsatEngagementCategoryIds[i] });
        if (category !== undefined && category !== null) {
          categoryNames.push(category.name);
        }
      }
    }

    return categoryNames;
  };

  function getSurveyItemNames(nsatEngagementCategories, nsatEngagementCategoryId, nsatEngagementSurveyItemIds) {
    var surveyItemNames = [];

    if (Array.isArray(nsatEngagementCategories) && nsatEngagementCategories.length > 0 &&
      nsatEngagementCategoryId !== undefined) {
      var category = _.find(nsatEngagementCategories, { "id": nsatEngagementCategoryId });

      if (category !== undefined && category !== null &&
        Array.isArray(nsatEngagementSurveyItemIds) && nsatEngagementSurveyItemIds.length > 0) {
        for (var i = 0; i < nsatEngagementSurveyItemIds.length; i++) {
          var surveyItem = _.find(category.surveyItems, { "id": nsatEngagementSurveyItemIds[i] });
          if (surveyItem !== undefined && surveyItem !== null) {
            surveyItemNames.push(surveyItem.name);
          }
        }
      }
    }

    return surveyItemNames;
  };

  return chartUnitPerformanceNsatEngagementService;
}]);
