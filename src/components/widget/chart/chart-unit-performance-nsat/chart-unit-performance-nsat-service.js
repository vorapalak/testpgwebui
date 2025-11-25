'use strict';

angular.module('chartUnitPerformanceNsatModule').factory('chartUnitPerformanceNsatService', [function() {
  var chartUnitPerformanceNsatService = {};

  chartUnitPerformanceNsatService.getCategoryIds = function(categories) {
    return getCategoryIds(categories);
  };

  chartUnitPerformanceNsatService.getUnitIds = function(units) {
    return getUnitIds(units);
  };

  chartUnitPerformanceNsatService.parseUnitPerformanceNsatData = function(categories) {
    return parseUnitPerformanceNsatData(categories);
  };

  chartUnitPerformanceNsatService.getPeerGroup = function(unitPerformanceResponse){
    return getPeerGroup(unitPerformanceResponse);
  };

  chartUnitPerformanceNsatService.getUnitNameById = function(nsatUnits,unitId){
    return getUnitNameById(nsatUnits,unitId);
  };

  function getCategoryIds(categories){
    var categoryIds = categories.map(function(category){
      return category.id;
    });
    return categoryIds;
  };

  function getUnitIds(units){
    var unitIds = units.map(function(unit){
      return unit.id;
    });
    return unitIds;
  };

  function parseUnitPerformanceNsatData(categories) {
    var measures = [];
    var unitScores = new Map();
    var peerGroupScore = [];
    _.each(categories, function(category) {
      measures.push(category.measure.description);
      peerGroupScore.push({'peerGroupId':category.peerGroupScore.peerGroup.peerGroupId, 'peerGroupName': category.peerGroupScore.peerGroup.peerGroupName, 'value': category.peerGroupScore.value, 'measure': category.measure.description, 'drilldown': 'p' + category.measure.measureId + '-' + category.peerGroupScore.peerGroup.peerGroupId });
      _.each(category.unitScores, function(unitscore) {
        if (unitScores.get(unitscore.unit.unitId) === undefined) {
          var scores = [];
          scores.push({ 'description': unitscore.unit.description, 'value': unitscore.value, 'measure': category.measure.description, 'drilldown': 'u' + category.measure.measureId + '-' + unitscore.unit.unitId });
          unitScores.set(unitscore.unit.unitId, scores);
        } else {
          var scores = unitScores.get(unitscore.unit.unitId);
          scores.push({ 'description': unitscore.unit.description, 'value': unitscore.value, 'measure': category.measure.description, 'drilldown': 'u' + category.measure.measureId + '-' + unitscore.unit.unitId });
          unitScores.set(unitscore.unit.unitId, scores);
        }
      });
    });
    return {
      "measures": measures,
      "unitScores": unitScores,
      "peerGroupScore": peerGroupScore
    };
  };

  function getPeerGroup(categories) {
    var peerGroup = '';
    if (typeof categories !== 'undefined' && categories !== null) {
      _.some(categories, function(category) {
        if (typeof category !== 'undefined' && category !== null) {
          if (typeof category.peerGroupScore !== 'undefined' && category.peerGroupScore !== null)
            peerGroup = category.peerGroupScore.peerGroup.peerGroupName;
            return true;
        }
      });
      return peerGroup;
    }
  };

  function getUnitNameById(nsatUnits,unitId){
    var units = _.where(nsatUnits, { "id": unitId });
        if (units != undefined && units.length > 0)
          return units[0].name;
        return "";
  };

  return chartUnitPerformanceNsatService;
}]);
