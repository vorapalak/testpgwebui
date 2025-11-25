angular.module('pxUnitPerfScentModule.controller', [
  'pxUnitPerfScentModule.service',
  'magnetSoiFooterModule.service',
  'breakout.service.module'
]).controller('PxUnitPerfScentController', [
  '$scope',
  'pxUnitPerfScentService',
  'magnetSoiFooterService',
  '$sessionStorage',
  'breakoutService',
  'serviceSelectionService',
  function ($scope,
            pxUnitPerfScentService,
            magnetSoiFooterService,
            $sessionStorage,
            breakoutService,
            serviceSelectionService) {
    var vm = this

    pxUnitPerfScentService.resetSelection()

    vm.loaded = false
    vm.benchmarks = [{}]
    vm.services = [{}]
    vm.categories = [{}]
    vm.surveyItems = [{}]
    vm.units = [{}]
    vm.dateTypes = [{}]
    vm.dateTypeSelected = 0
    vm.breakoutType = ''
    breakoutService.defaultBreakoutType = self.breakoutType;

    vm.serviceChange = function (selected) {
      var data = pxUnitPerfScentService.getAll(selected.id, vm.npsWidgetTypeId);
      var benchmarks = data[0];
      var categories = data[1];
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service = vm.serviceSelected = selected
      
      loadFirstBenchmarksOrEmpty(benchmarks);
      loadFirstCategoriesWithDefaultSurveyItemOrEmpty(categories);
      updateAndVerifyButtons();
      notifyUnitPerformanceSectionChanged(selected);
      loadDateLabels(selected.id);
    }

    vm.benchmarkChange = function (selected) {
      vm.benchmarkSelected = selected
      updateAndVerifyButtons()
    }

    vm.categoryChange = function (selected) {
      vm.categorySelected = selected
      loadFirstSurveyItemsOrEmptyFromCategory(selected)
      updateAndVerifyButtons()
    }

    vm.surveyItemChange = function (selected) {
      vm.surveyItemSelected = selected
      updateAndVerifyButtons()
    }

    $scope.$on('magnet-units-selection-changed', unitChange)
    function unitChange (event, unitService) {
      vm.unitSelected = unitService.unitSelected
      if (!pxUnitPerfScentService.prevUnitList && !pxUnitPerfScentService.prevUnitSelected) {
        pxUnitPerfScentService.prevUnitList = unitService.unitList
        pxUnitPerfScentService.prevUnitSelected = unitService.unitSelected
        updateAndSetDisableFields()
        vm.loaded = true
      } else updateAndVerifyButtons()
    }

    $scope.$on('px-unit-perf-scent-reset', resetFields)
    function resetFields (event, service) {
      var data = pxUnitPerfScentService.getAll(service.prevServiceSelected.id, vm.npsWidgetTypeId);
      var benchmarks = data[0];
      var categories = data[1];
      loadServices(vm.services, service.prevServiceSelected.id);
      loadBenchmarks(benchmarks, service.prevBenchmarkSelected.id);
      loadCategories(categories, service.prevCategorySelected.id, service.prevSurveyItemSelected.id);
      setBreakoutType(service.prevServiceSelected, service.prevBreakoutTypeSelected);
      updateAndSetDisableFields();
      notifyUnitPerformanceSectionReset(service);
      setDateType(service.prevDateTypeSelected);
    }

    $scope.$on('date-type-selection-changed', function (event, selectedDateType) {
      vm.dateTypeSelected = selectedDateType
      setDateLabel(selectedDateType)
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateType = selectedDateType
      updateAndVerifyButtons()
    }, true)

    $scope.$on('breakout-type-selection-changed', function (event, breakoutType) {
      vm.breakoutType = breakoutService.getBreakoutTypeLabelForId(breakoutType);
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType = vm.breakoutType;
      updateAndVerifyButtons()
    }, true)

    function setDateLabel (selectedDate) {
      vm.dateTypes.forEach(function (element) {
        if (element.id === selectedDate) {
          pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel = element.label
        }
      })
    }

    loadComponent()
    function loadComponent () {
      setDefaultData()
    }

    function setDefaultData () {
      loadStaticData()
      var data = pxUnitPerfScentService.getAll(vm.serviceSelected.id, vm.npsWidgetTypeId);
      var benchmarks = data[0];
      var categories = data[1];
      setDefaultServices(vm.services);
      setDefaultBenchmarks(benchmarks);
      setDefaultCategories(categories);
      updateAndSetDisableFields();
      notifyUnitPerformanceSectionChanged(vm.serviceSelected);
      setDefaultDateType();
    }

    function notifyUnitPerformanceSectionReset (service) {
      $scope.$broadcast('px-unit-perf-service-selection-reset', service)
    }

    function notifyUnitPerformanceSectionChanged (service) {
      vm.breakoutType = pxUnitPerfScentService.getDefaultBreakdownTypeForServiceUnitPerf(service.serviceId);
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType = vm.breakoutType
      serviceSelectionService.serviceSelected = service;
      $scope.$broadcast('px-unit-perf-service-selection-changed', service, vm.breakoutType)
    }

    function loadStaticData () {
      setDefaultServices(vm.widgetDetail.services)
      setDefaultBenchmarks(vm.widgetDetail.benchmarks)
      setFields()
    }

    function GetServiceFromSession(serviceId)
    {
      var selectedService = _.find($sessionStorage.userProfile.servicesDefaults, {'serviceId' : serviceId});
      return selectedService;
    }

    function setDefaultServices (services) {
      loadServices(vm.widgetDetail.services, vm.widgetDetail.services[0].id);
      pxUnitPerfScentService.prevServiceSelected = vm.serviceSelected;
      setBreakoutTypeForService(vm.serviceSelected.serviceId);
    }

    function setBreakoutTypeForService(serviceId)
    {
      var breakoutType = 'None';
      var selectedService = GetServiceFromSession(serviceId);
      if(selectedService != null)
        breakoutType = selectedService.defaultBreakoutType;
      vm.breakoutType = breakoutType;
      pxUnitPerfScentService.prevBreakoutTypeSelected = vm.breakoutType;
      setBreakoutType(selectedService, breakoutType);
    }    

    function setDefaultCategories (categories) {
      loadCategories(categories, categories[0].id)
      pxUnitPerfScentService.prevCategorySelected = vm.categorySelected
      setDefaultSurveyItems(vm.categorySelected.surveyItems)
    }

    function setDefaultSurveyItems (surveyItems) {
      loadSurveyItems(surveyItems, surveyItems[0].id)
      pxUnitPerfScentService.prevSurveyItemSelected = vm.surveyItemSelected
    }

    function setDefaultBenchmarks (benchmarks) {
      loadBenchmarks(benchmarks, benchmarks[0].id)
      pxUnitPerfScentService.prevBenchmarkSelected = vm.benchmarkSelected
    }

    function setDefaultDateType () {
      vm.dateType = vm.dateTypes[0].id
      pxUnitPerfScentService.prevDateTypeSelected = vm.dateTypeSelected
    }

    function setDateType (datetypeId) {
      vm.dateType = datetypeId;
    }

    function loadServices (services, serviceId) {
      vm.services = services
      vm.serviceSelected = pxUnitPerfScentService.getDefaultById(vm.services, serviceId)
      loadDateLabels(vm.serviceSelected.serviceId)
    }

    function setBreakoutType (service, breakoutType) {
      $scope.$broadcast('service-selection-changed', breakoutType, service)
    }

    function loadDateLabels (serviceId) {
      var selectedService = GetServiceFromSession(serviceId);
      if(selectedService != null)
      {
        vm.dateTypes = [
          {id: 0, label: selectedService.receivedDateLabel},
          {id: 1, label: selectedService.dischargeDateLabel}
        ]

      }
      setDateLabel(vm.dateTypeSelected)
    }

    function loadFirstBenchmarksOrEmpty (benchmarks) {
      if (!benchmarks.length) {
        vm.benchmarks = benchmarks
      } else loadBenchmarks(benchmarks, benchmarks[0].id)
    }

    function loadBenchmarks (benchmarks, benchmarkId) {
      vm.benchmarks = benchmarks
      vm.benchmarkSelected = pxUnitPerfScentService.getDefaultById(vm.benchmarks, benchmarkId)
    }

    function loadFirstCategoriesWithDefaultSurveyItemOrEmpty (categories) {
      if (!categories.length) {
        vm.surveyItems = []
        vm.categories = categories
      } else loadCategoriesWithDefaultSurveyItem(categories, categories[0].id)
    }

    function loadCategoriesWithDefaultSurveyItem (categories, categoryId) {
      vm.categories = categories
      vm.categorySelected = pxUnitPerfScentService.getDefaultById(vm.categories, categoryId)
      loadSurveyItems(vm.categorySelected.surveyItems, vm.categorySelected.surveyItems[0].id)
    }

    function loadCategories (categories, categoryId, surveyItemId) {
      vm.categories = categories
      vm.categorySelected = pxUnitPerfScentService.getDefaultById(vm.categories, categoryId)
      loadSurveyItems(vm.categorySelected.surveyItems, surveyItemId)
    }

    function loadFirstSurveyItemsOrEmptyFromCategory (category) {
      if (!category || !category.surveyItems.length) {
        vm.surveyItems = []
      } else loadSurveyItems(category.surveyItems, category.surveyItems[0].id)
    }

    function loadSurveyItems (surveyItems, surveyItemId) {
      vm.surveyItems = surveyItems
      vm.surveyItemSelected = pxUnitPerfScentService.getDefaultById(vm.surveyItems, surveyItemId)
    }

    function updateAndSetDisableFields () {
      setFields()
      setEnableButton(false, false)
    }

    function updateAndVerifyButtons () {
      setFields()
      configurationChange()
    }

    function setFields () {
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId = vm.npsWidgetTypeId
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark = vm.benchmarkSelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service = vm.serviceSelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category = vm.categorySelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem = vm.surveyItemSelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units = vm.unitSelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateType = vm.dateTypeSelected
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType = vm.breakoutType
    }

    function configurationChange () {
      var enableButton = Boolean(
        vm.benchmarkSelected &&
        vm.serviceSelected &&
        vm.categorySelected &&
        vm.surveyItemSelected &&
        vm.unitSelected != null ? vm.unitSelected.length : vm.unitSelected &&
        vm.dateTypes
        )
      setEnableButton(enableButton, !enableButton)
    }

    function setEnableButton (enableButton, enableCancel) {
      magnetSoiFooterService.submit = enableButton
      magnetSoiFooterService.cancel = enableButton || enableCancel
      $scope.$broadcast('magnet-footer-service-changed', vm.npsWidgetTypeId)
    }
  }])
