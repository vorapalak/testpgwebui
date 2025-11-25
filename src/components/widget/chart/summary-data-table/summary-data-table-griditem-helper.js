angular.module('summaryDataTableModule.griditem.helper', [
  'summaryDataTableModule.service',
  'utilityModule.questions'
]).factory('summaryDataTableGridItemHelper', [
  'summaryDataTableService',
  'questions',
  function (summaryDataTableService, questions) {
    function formatDataItem (viewModel, dataItem) {
      var dataRange = summaryDataTableService.getDataRange(dataItem, viewModel.isCustomDate, viewModel.timeFrameLabel)
      var treeLevel = summaryDataTableService.getTreeLevel(dataItem.surveyItemType)
      var isPgOverall = summaryDataTableService.isPgOverall(dataItem.surveyItemType)
      var isSectionOrDomain = summaryDataTableService.isSectionOrDomain(dataItem.surveyItemType)
      var reportName = summaryDataTableService.getReportName(dataItem)
      var dataValues = summaryDataTableService.calculateDataValues(dataRange, viewModel.metric, viewModel.isCustomDate)

      return {
        'surveyItem': reportName,
        'nValue': dataValues.nValue,
        'previousValue': dataValues.previous,
        'currentValue': dataValues.current,
        'delta': dataValues.delta,
        $$treeLevel: treeLevel,
        'type': dataItem.surveyItemType,
        'isPgOverall': isPgOverall,
        'isSection': isSectionOrDomain,
        'childrenCount': (dataItem.surveyItems) ? (dataItem.surveyItems.length) : 0
      }
    }

    function pushItemToGrid (viewModel, gridItem) {
      if (questions.isPG(gridItem.type)) {
        if (!gridItem.$$treeLevel) {
          viewModel.pgItemParentCount++
        }
        viewModel.pgGridOptions.data.push(gridItem)
      } else if (questions.isCahps(gridItem.type)) {
        if (!gridItem.$$treeLevel) {
          viewModel.cahpsItemParentCount++
        }
        viewModel.cahpsGridOptions.data.push(gridItem)
      }
    }

    return {
      formatDataItem: formatDataItem,
      pushItemToGrid: pushItemToGrid
    }
  }
])
