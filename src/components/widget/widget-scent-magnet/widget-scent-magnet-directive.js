'use strict';

angular.module('widgetScentMagnetModule').directive('widgetScentMagnet', [function() {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/widget-scent-magnet.html',
    scope: {
      'property': '=',
      'npsWidgetId': '@',
      'npsWidgetTypeId': '@',      
      'widgetDetail': '=',
      'magnetNsatSoiPanel': '=' // this will enable/disable/show/hide SOI panel & Chevron
    },
    controller: 'ScentMagnetController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
  }
}]);

angular.module('widgetScentMagnetModule').controller('ScentMagnetController', [
  '$scope', 
  '$state', 
  '$sessionStorage', 
  function(
    $scope, 
    $state, 
    $sessionStorage
  ) {

  var vm = this;

  //Listening for a 'close-SOI' event, triggered from the magnet-soi-footer, on click. 
  $scope.$on('close-SOI', function(event, args) {
    $scope.setvalue = args.setvalue;
    $scope.showScent = $scope.setvalue;
  }); 

  //this will enable/disable/show/hide SOI panel & Chevron on NSAT drilldown/drillup chart
  $scope.$watch('vm.magnetNsatSoiPanel', function(newValue) {
    if ((vm.npsWidgetTypeId == 10 || vm.npsWidgetTypeId == 12) && typeof $scope.showScent !== 'undefined') {
      $scope.showScent = !vm.magnetNsatSoiPanel.closeSoiPanel;
    }
  }, true);

}]);