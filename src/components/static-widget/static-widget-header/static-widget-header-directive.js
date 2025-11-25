'use strict'

angular.module('staticWidgetHeaderModule').directive('staticWidgetHeader', [function() {
  return {
    restrict: 'A',
    templateUrl: './Components/static-widget/static-widget-header/static-widget-header.html',
    scope: {
      'widgetName': '=',
      'widgetBenchmark': '=',
      'widgetPeergroup': '=',
      'npsWidgetTypeId': '@',
      'widgetDate': '=',
      'widgetRole': '='
    },
    controller: 'StaticWidgetHeaderController',
    controllerAs: 'staticWidgetHeaderVm',
    bindToController: true
  }
}]);

angular.module('staticWidgetHeaderModule').controller('StaticWidgetHeaderController', [
  'staticWidgetService',
  'pxUnitPerfScentService',
  'pxRadialScentService',
   function (staticWidgetService, pxUnitPerfScentService, pxRadialScentService
  ) {

    var staticWidgetHeaderVm = this;
    var nursingHierarchyRoleName = 'Nursing Hierarchy Present';

    staticWidgetHeaderVm.computeWidgetName = function (name, benchmark, dateTypeLabel,nurseRole) {
      if (dateTypeLabel)
        return name + ' - ' + benchmark + ' - ' + dateTypeLabel;
      else if (nurseRole && (nurseRole !== nursingHierarchyRoleName))
        return name + ' - ' + benchmark + ' - ' + nurseRole;
      else 
       return name + ' - ' + benchmark;
    }

    staticWidgetHeaderVm.computeWidgetDomainName = function (name) {
      if (name !== null && name !== '') {
        return name;
      }
    }

    staticWidgetHeaderVm.computeWidgetPeerGroup = function(peerGroup){
      if (peerGroup !== null && peerGroup !== '') {
        return ' - ' + peerGroup;
      }
      else {
        return ' - ' + 'N/A';
      }
    }  
}]);
