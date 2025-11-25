angular.module('gidModule.widget.helper', [
  'gidModule.service',
  'siteLabelModule',
  'utilities.timeFrame'
]).factory('gidWidgetHelper', [
  'gidService',
  'siteLabel',
  'timeFrameUtility',
  function (gidService, siteLabelService, timeFrameUtility) {
    function configureWidgetRendering (vm, data) {
      if (!vm.requestTimeout) {
        var widgetDetail = data.widgetDetail

        vm.metric = widgetDetail.metrics[0]
        vm.serviceName = widgetDetail.services[0].serviceName
        vm.siteLabel = siteLabelService.extractSiteLabel(data.widgetDetail)
        vm.dateType = gidService.getDateType(data.widgetDetail)
        vm.timeFrameLabel = timeFrameUtility.getLabel(widgetDetail.widgetTypeTimeframe, widgetDetail.dateFrom, widgetDetail.dateTo)
      }
    }

    return {
      configureWidgetRendering: configureWidgetRendering
    }
  }
])
