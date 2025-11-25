'use strict'

angular.module('fieldCategorySurveyItemModule').directive('fieldCategorySurveyItem', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-category-survey-item/field-category-survey-item.html',
    scope: {
      'npsWidgetId': '@'
    },
    controller: 'FieldCategorySurveyItemController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('fieldCategorySurveyItemModule').controller('FieldCategorySurveyItemController', [
  '$rootScope',
  '$scope',
  'magnetSoiFooterService',
  '$sessionStorage',
  'serviceSelectionService',
  'categorySurveyItemService',
  'magnetServiceApi',
  'pxUnitPerfScentService',
  '_',
  function (
     $rootScope,
     $scope,
     magnetSoiFooterService,
     $sessionStorage,
     serviceSelectionService,
     categorySurveyItemService,
     magnetServiceApi,
     pxUnitPerfScentService,
     _
  ) {
    var fieldVm = this

    fieldVm.categorySurveyItemService = categorySurveyItemService
    fieldVm.categorySurveyItemService.resetSelection()

    fieldVm.serviceSelectionService = serviceSelectionService
    var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null

    if (serviceId !== null) {
      getCategories(serviceId)
    }

    $scope.$on('px-unit-perf-service-selection-changed', function (event, serviceSelectionService) {
      fieldVm.categorySurveyItemService.resetSelection()
      var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null
      if (serviceId !== null) {
        getCategories(serviceId)
      }
    }, true)

    $scope.$on('px-radial-service-selection-changed', function (event, serviceSelectionService) {
      fieldVm.categorySurveyItemService.resetSelection()
      var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null
      if (serviceId !== null) {
        getCategories(serviceId)
      }
    }, true)

    function getCategories (serviceId) {
      magnetServiceApi.getPxDashboardWidgetCategories({
        accountId: $sessionStorage.accountSelected.accountId,
        widgetId: fieldVm.npsWidgetId,
        serviceId: serviceId
      })
        .$promise.then(function (data) {
          categorySurveyItemService.categoryList = data.response
          setDefaultCategorySurveyItem()
        },
          function (error) {
            console.log('An error occured while loading the PX magnet categories for a given service.')
          })
    }
    function setDefaultCategorySurveyItem () {
      if (typeof categorySurveyItemService.categoryList !== 'undefined' && categorySurveyItemService.categoryList !== null) {
        fieldVm.categoryList = _.sortBy(categorySurveyItemService.categoryList, function (category) { return category.name.toLowerCase() }) // sorted alphabatically
        fieldVm.categorySelected = fieldVm.categoryList[0]
        if (typeof fieldVm.categorySelected !== 'undefined' && fieldVm.categorySelected !== null) {
          fieldVm.categorySelected.surveyItemList = _.sortBy(fieldVm.categorySelected.surveyItems, function (surveyItem) {
            return surveyItem.name.toLowerCase()
          }) // sorted alphabatically
          fieldVm.categorySelected.surveyItemSelected = fieldVm.categorySelected.surveyItemList[0]
          saveCategorySurveyItem()
        }
      }
    }

    fieldVm.saveCategory = function () {
      categorySurveyItemService.categoryChanged = true
      fieldVm.categorySelected.surveyItemList = _.sortBy(fieldVm.categorySelected.surveyItems, function (surveyItem) { return surveyItem.name.toLowerCase() })
      fieldVm.categorySelected.surveyItemSelected = fieldVm.categorySelected.surveyItemList[0]
      saveCategorySurveyItem()
    }

    fieldVm.saveSurveyItem = function () {
      saveCategorySurveyItem()
    }

    function saveCategorySurveyItem () {
      categorySurveyItemService.categoryList = fieldVm.categoryList
      categorySurveyItemService.categorySelected = fieldVm.categorySelected
      categorySurveyItemService.categorySelected.surveyItemSelected = fieldVm.categorySelected.surveyItemSelected
      $rootScope.$broadcast('magnet-category-survey-item-selection-changed', categorySurveyItemService)
    }

    $scope.$on('px-unit-perf-scent-reset', function (event, args) {
      if (typeof pxUnitPerfScentService.prevCategorySelected !== 'undefined' &&
        pxUnitPerfScentService.prevCategorySelected !== null &&
        typeof pxUnitPerfScentService.prevSurveyItemSelected !== 'undefined' &&
        pxUnitPerfScentService.prevSurveyItemSelected !== null) {
        resetFieldCategorySurveyItem()
      }
    }, true)

    function resetFieldCategorySurveyItem () {
      fieldVm.categoryList = pxUnitPerfScentService.prevCategoryList
      fieldVm.categorySelected = _.findWhere(fieldVm.categoryList, {id: pxUnitPerfScentService.prevCategorySelected.id})
      if (typeof fieldVm.categorySelected !== 'undefined' && fieldVm.categorySelected !== null) {
        fieldVm.categorySelected.surveyItemList = _.sortBy(fieldVm.categorySelected.surveyItems, function (surveyItem) { return surveyItem.name.toLowerCase() })
        fieldVm.categorySelected.surveyItemSelected = _.findWhere(fieldVm.categorySelected.surveyItemList, {id: pxUnitPerfScentService.prevSurveyItemSelected.id})

        categorySurveyItemService.categoryList = fieldVm.categoryList
        categorySurveyItemService.categorySelected = fieldVm.categorySelected
        categorySurveyItemService.categorySelected.surveyItemSelected = fieldVm.categorySelected.surveyItemSelected
      }
    }
  }
])
