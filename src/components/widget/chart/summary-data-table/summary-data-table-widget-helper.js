angular.module('summaryDataTableModule.widget.helper', [
  'summaryDataTableModule.service',
  'siteLabelModule',
  'utilities.timeFrame'
]).factory('summaryDataTableWidgetHelper', [
  'summaryDataTableService',
  'siteLabel',
  'timeFrameUtility',
  function (summaryDataTableService, siteLabelService, timeFrameUtility) {
    function configureWidgetRendering (viewModel, data) {
      if (!viewModel.requestTimeout) {
        var widgetDetail = data.widgetDetail

        if (widgetDetail.dateFrom) {
          viewModel.dateFrom = widgetDetail.dateFrom
          viewModel.dateTo = widgetDetail.dateTo
          viewModel.isCustomDate = true
        } else {
          // Show Previous value column
          viewModel.pgGridOptions.columnDefs[2].visible = true
          viewModel.cahpsGridOptions.columnDefs[2].visible = true
          // Show Delta column
          viewModel.pgGridOptions.columnDefs[4].visible = true
          viewModel.cahpsGridOptions.columnDefs[4].visible = true
        }
        viewModel.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)
        

        // Show Current value column
        viewModel.pgGridOptions.columnDefs[3].visible = true
        viewModel.cahpsGridOptions.columnDefs[3].visible = true

        viewModel.metric = widgetDetail.metrics[0]
        viewModel.serviceName = widgetDetail.services[0].serviceName
        viewModel.siteLabel = siteLabelService.extractSiteLabel(data.widgetDetail)
        viewModel.benchmarkPeriod = summaryDataTableService.getBenchmarkPeriod(data, widgetDetail.metrics[0])

        // peerGroups
        viewModel.peerGroupInfo = widgetDetail.peerGroups[0]
        viewModel.peerGroupNdata = data.treeResults[0].resultData
      }
    }

    return {
      configureWidgetRendering: configureWidgetRendering
    }
  }
])
