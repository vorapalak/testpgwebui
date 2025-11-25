'use strict'

angular.module('staticWidgetModule').directive('staticWidget', function () {
  return {
    restrict: 'A',
    templateUrl: './Components/static-widget/static-widget.html',
    scope: {
      'widgetConfiguration': '=',
      'widgetDetail': '=',
      'npsDashboardTypeId': '@',
      'npsWidgetTypeId': '@',
      'npsWidgetId': '@'
    },
    controller: 'StaticWidgetController',
    controllerAs: 'staticWidgetVm',
    bindToController: true
  }
})

angular.module('staticWidgetModule').controller('StaticWidgetController', [
  '$scope',
  function (
    $scope
  ) {
    var staticWidgetVm = this

    var benchmark = null
    var service = null
    var dateLabel = null
    var dateType = null
    var breakoutType = null
    var nurserole = null

    staticWidgetVm.errorMessage = {}
    staticWidgetVm.peergroup = ''
    staticWidgetVm.benchmark = ''
    staticWidgetVm.nsatSoiPanel = {} // this will hide/show chevron and soi-panel of nsat unit perf
    staticWidgetVm.nsatSoiPanel.hideChevron
    staticWidgetVm.nsatSoiPanel.closeSoiPanel
    staticWidgetVm.timeframe = ''
    staticWidgetVm.dateLabel = ''
    staticWidgetVm.dateType = ''
    staticWidgetVm.breakoutType = ''
    staticWidgetVm.nurserole = ''

    if (staticWidgetVm.widgetConfiguration !== null) {
      staticWidgetVm.widgetName = staticWidgetVm.widgetConfiguration.uiLabel
      }

     
    $scope.$on('radial-timeframe-changed', function(event, data) {
      if((staticWidgetVm.npsWidgetTypeId == 7 || staticWidgetVm.npsWidgetTypeId == 9
        || staticWidgetVm.npsWidgetTypeId == 13) 
        && staticWidgetVm.npsWidgetTypeId === data.widgetTypeId){
          staticWidgetVm.timeframe = data.timeframe
        }
    })


    $scope.$on('nsci-radial-timeframe-changed', function (event, data) {
      if ((staticWidgetVm.npsWidgetTypeId == 7 || staticWidgetVm.npsWidgetTypeId == 9) && staticWidgetVm.npsWidgetTypeId === data.widgetTypeId) {
        staticWidgetVm.timeframe = data.timeframe
      }
    })

    $scope.$on('px-unit-perf-scent-widget-object-changed', function (event, pxUnitPerfScentService) {
      if (staticWidgetVm.npsWidgetTypeId === pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId) {
        benchmark = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark.name
        staticWidgetVm.benchmark = benchmark
        dateLabel = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel
        staticWidgetVm.dateLabel = dateLabel
        breakoutType = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType
        staticWidgetVm.breakoutType = breakoutType;
      }
    })

    $scope.$on('px-radial-scent-widget-object-changed', function (event, pxRadialScentService) {
      if (staticWidgetVm.npsWidgetTypeId === pxRadialScentService.pxRadialScentWidgetObjectPrepared.widgetTypeId) {
        var selectedServices = GetSelectedServices(pxRadialScentService.pxRadialScentWidgetObjectPrepared.servicesSelected);

        benchmark = GetBenchmarkHeaderLabel(selectedServices);
        service = GetServiceHeaderLabel(selectedServices)
        dateType = pxRadialScentService.pxRadialScentWidgetObjectPrepared.fullDateLabel
        staticWidgetVm.benchmark = benchmark + ' - ' + service + ' - ' + dateType
      }
    })

    function GetSelectedServices(selectedServices)
    {
      var servicesSelected = [];
      angular.forEach(selectedServices, function (svc) {
        if (svc.checked) {
          var service =
          {
            'serviceName': svc.serviceName,
            'benchmarkName': svc.selectedPeergroup.name
          }
          servicesSelected.push(service);
        }
      });
      return servicesSelected;
    }

    function GetBenchmarkHeaderLabel(selectedServices)
    {
      var benchmarkLabel = "Multiple Benchmarks";
      if(selectedServices.length > 0)
      {
        benchmarkLabel = selectedServices[0].benchmarkName;
        if(selectedServices.length > 1)
        {
          var keepGoing = true;
          angular.forEach(selectedServices, function(svc)
          {
            if(keepGoing)
            {
              if(svc.benchmarkName != benchmarkLabel)
              {
                benchmarkLabel = "Multiple Benchmarks";
                keepGoing = false;
              }
            }
          });
        }
      }
      return benchmarkLabel;
    }

    function GetServiceHeaderLabel(selectedServices)
    {
      var serviceLabel = "Multiple Services";
      if(selectedServices.length > 0)
      {
        serviceLabel = selectedServices[0].serviceName;
        if(selectedServices.length > 1)
          serviceLabel = "Multiple Services";
      }      
      return serviceLabel
    }

    $scope.$on('nsat-engagement-unit-perf-scent-widget-object-changed', function (event, nsatEngagementUnitPerfScentService) {
      if (staticWidgetVm.npsWidgetTypeId === nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId) {
        benchmark = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark.name
        nurserole = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.nurseRole.roleName
        
        staticWidgetVm.benchmark = benchmark
        staticWidgetVm.nurserole = nurserole
      }
    })

    $scope.$on('nsat-engagement-radial-scent-widget-object-changed', function (event, nsatEngagementRadialScentService) {
      if (staticWidgetVm.npsWidgetTypeId === nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId) {
        benchmark = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark.name
        nurserole = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole.roleName
     
        staticWidgetVm.benchmark = benchmark
        staticWidgetVm.nurserole = nurserole
      }
    })
    
  }])
