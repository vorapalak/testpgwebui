'use strict'

var wizardContainerModule = angular.module('wizardContainerModule', [
  'wizardsModule',
  'screensModule',
  'fieldsModule',
  'widgetSaveModule',
  'ivh.treeview',
  'wizardContainerModule.service'
])

wizardContainerModule.config(['ivhTreeviewOptionsProvider', '$provide', function (ivhTreeviewOptionsProvider, $provide) {
  ivhTreeviewOptionsProvider.set({
    useCheckboxes: true,
    expandToDepth: 1,
    twistieCollapsedTpl: '<span class="glyphicon glyphicon-chevron-right"></span>',
    twistieExpandedTpl: '<span class="glyphicon glyphicon-chevron-down"></span>',
    twistieLeafTpl: '',
    validate: false
  })
}])

wizardContainerModule.directive('wizardContainer', [ function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/wizards/wizard-container/wizard-container.html',
    scope: {

    },
    controller: WizardContainerController,
    controllerAs: 'wizardVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

var WizardContainerController = [
  'wizardContainerService',
  '$scope',
  'fieldWidgetNameService',
  'fieldDateTypeService',
  'fieldFilterService',
  'fieldBreakoutService',
  'fieldPeerGroupService',
  'fieldBenchmarkService',
  'fieldCmsViewService',
  'fieldAdjustmentService',
  'fieldChartTypeService',
  'fieldYaxisService',
  'fieldXaxisService',
  'metricProperty',
  'serviceSiteProperty',
  'surveyItemProperty',
  'timeFrameProperty',
  function (
    wizardContainerService,
              $scope,
              fieldWidgetNameService,
              fieldDateTypeService,
              fieldFilterService,
              fieldBreakoutService,
              fieldPeerGroupService,
              fieldBenchmarkService,
              fieldCmsViewService,
              fieldAdjustmentService,
              fieldChartTypeService,
              fieldYaxisService,
              fieldXaxisService,
              metricProperty,
              serviceSiteProperty,
              surveyItemProperty,
              timeFrameProperty
            ) {
    var wizardVm = this

      // Reset, always open first screen i.e. select widget type
    wizardVm.activeWizard = wizardContainerService.activeWizard

      // Which Screen To Show in the wizard if it changes
    wizardVm.wizardContainerService = wizardContainerService
    $scope.$watch('wizardVm.wizardContainerService', function () {
      wizardVm.activeWizard = wizardContainerService.activeWizard
    }, true)
  }]
