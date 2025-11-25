'use strict';

fieldChartTypeModule.directive('fieldChartType', [function(){
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-chart-type/field-chart-type.html',
    scope: {

    },
    controller: FieldChartTypeController,
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}]);

var FieldChartTypeController = ['fieldChartTypeService', '$scope', 'widgetTypeApi', 'wizardContainerService',
                      function (chartTypeService, $scope, widgetTypeApi, wizardContainerService){

  var fieldVm = this;

  setChartType();
  function setChartType(){
    console.log('setChartType');
    
    if(chartTypeService.chartTypeSelected === null){
      getChartType();
    }else{
      fieldVm.chartTypeList = chartTypeService.chartTypeList;
      fieldVm.chartTypeSelected = chartTypeService.chartTypeSelected;
    }
  }


  function getChartType(){
    console.log('getChartType');

    widgetTypeApi.get({
      'widgetTypeId': wizardContainerService.activeWizard.current.id,
      'actionName': 'ChartTypes'
    })
      .$promise.then(function(data){
        console.log(fieldVm.chartTypeList, 'chart type list');

        fieldVm.chartTypeList = data.response.chartType;
        fieldVm.chartTypeSelected = fieldVm.chartTypeList[0];

        fieldVm.saveChartType();

      }, function(){
        console.log('getchartTypeList failed');
      })
  };


  fieldVm.saveChartType = function(){
    console.log('saveChartType');
    chartTypeService.chartTypeList = fieldVm.chartTypeList;
    chartTypeService.chartTypeSelected = fieldVm.chartTypeSelected;
  }


}];