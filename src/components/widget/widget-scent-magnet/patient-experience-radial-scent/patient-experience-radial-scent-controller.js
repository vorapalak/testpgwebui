'use strict'

angular.module('pxRadialScentModule.controller', [
  'pxRadialScentModule.service',
  'magnetSoiFooterModule',
  'export.shared'
]).controller('PxRadialScentController', [
  '$scope',
  'pxRadialScentService',
  'magnetSoiFooterService',
  'multiservicewindowservice',
  function (
    $scope,
    pxRadialScentService,
    magnetSoiFooterService,
    multiservicewindowservice
  ) {
    var vm = this
    pxRadialScentService.resetSelection()

    vm.timeframeSelected = {}
    vm.dateTypeSelected = 'recDate'

    vm.dateTypeChange = function (selected) {
      vm.dateTypeSelected = selected
      updateAndVerifyButtons()
    }

    vm.timeframeChange = function (selected) {
      vm.timeframeSelected = selected
      updateAndVerifyButtons()
    }

    loadComponent()
    function loadComponent () {
      updateAndSetDisableFields()
    }

    $scope.$on('px-radial-scent-reset', resetFields)
    function resetFields (event, service) {
      updateAndSetDisableFields()
    }

    $scope.$on('radial-timefame-select-invalid', configInvalidSelect)
    function configInvalidSelect () {
      setEnableButton(false, false)
    }

    $scope.$on('multi-service-window-changed', function(event, serviceSelections)
    {
      var selectedServices = multiservicewindowservice.GetSelectedServices(serviceSelections);
        setEnableButton(selectedServices.length > 0, true);
    })

    function updateAndSetDisableFields () {
      setFields()
      setEnableButton(false, false)
    }

    function updateAndVerifyButtons () {
      setFields()
      configurationChange()
    }

    function setFields () {
      pxRadialScentService.pxRadialScentWidgetObjectPrepared.widgetTypeId = vm.npsWidgetTypeId
      pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected = vm.dateTypeSelected
    }

    function configurationChange () {
      var serviceSelected = multiservicewindowservice.AtLeastOneServiceSelected(multiservicewindowservice.currServiceSelections);
      var enableButton = Boolean(serviceSelected && vm.timeframeSelected && vm.dateTypeSelected)
      setEnableButton(enableButton, !enableButton)
    }

    function setEnableButton (enableButton, enableCancel) {
      magnetSoiFooterService.submit = enableButton
      magnetSoiFooterService.cancel = enableButton || enableCancel
      $scope.$broadcast('magnet-footer-service-changed', pxRadialScentService.pxRadialScentWidgetObjectPrepared.widgetTypeId)
    }
  }])
