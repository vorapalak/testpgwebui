angular.module('gidModule.griditem.helper', [
  'gidModule.service',
  'utilityModule.questions'
]).factory('gidGridItemHelper', [
  'gidService',
  'questions',
  function (gidService, questions) {
    function formatDataItem (viewModel, dataItem) {
      console.log(JSON.stringify(dataItem, undefined, 4))
      var treeLevel = 0
      var surveyItemType = gidService.getSurveyItemType(dataItem.surveyItemTypeId)
      var reportName = gidService.formatQuestionText(dataItem.reportName, dataItem.surveyItemTypeId)
      var startYear = dataItem.startYear
      var endYear = dataItem.endYear
      var startMonth = dataItem.startMonth
      var endMonth = dataItem.endMonth
      var startScore = dataItem.startScore
      var startN = dataItem.startNumberOfSurveys
      var endN = dataItem.endNumberOfSurveys
      var endScore = dataItem.endScore
      var scoreChange = dataItem.scoreChange
      var metricType = viewModel.metric.name

      return {
        'treeLevel': treeLevel,
        'surveyItem': reportName,
        'surveyItemType': surveyItemType,
        'startYear': startYear,
        'startMonth': startMonth,
        'startN': startN,
        'startScore': startScore,
        'endYear': endYear,
        'endMonth': endMonth,
        'endN': endN,
        'endScore': endScore,
        'scoreChange': scoreChange,
        'metricType': metricType
      }
    }

    function pushItemToGrid (viewModel, gridItem) {
      const ARRAY_SIZE = 5
      if (viewModel.incGridOptions.data.length < ARRAY_SIZE) {
        viewModel.incGridOptions.data.push(gridItem)
      } else {
        viewModel.decGridOptions.data.push(gridItem)
      }
    }

    return {
      formatDataItem: formatDataItem,
      pushItemToGrid: pushItemToGrid
    }
  }
])
