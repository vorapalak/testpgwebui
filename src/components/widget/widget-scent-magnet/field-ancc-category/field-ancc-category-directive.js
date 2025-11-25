'use strict'

angular.module('fieldAnccCategoryModule').directive('fieldAnccCategory', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-ancc-category/field-ancc-category.html',
    scope: {
      'npsWidgetTypeId': '@',
      'widgetDetail': '=',
      'npsWidgetId': '@'
    },
    controller: 'fieldAnccCategoryController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('fieldAnccCategoryModule').controller('fieldAnccCategoryController', [
  '$rootScope',
  '$scope',
  'anccCategoryService',
  'ivhTreeviewMgr',
  function (
   $rootScope,
   $scope,
   anccCategoryService,
   ivhTreeviewMgr
  ) {
    var fieldVm = this
    fieldVm.anccCategoryService = anccCategoryService
    fieldVm.anccCategoryService.resetSelection()

    InitCategories(fieldVm.npsWidgetTypeId)

    function InitCategories (npsWidgetTypeId) {
      if (npsWidgetTypeId == 10) {
        if (typeof fieldVm.widgetDetail.nsSubscaleCategories !== 'undefined' && fieldVm.widgetDetail.nsSubscaleCategories !== null) {
          fieldVm.anccCategories = _.sortBy(fieldVm.widgetDetail.nsSubscaleCategories, function (category) { return category.name.toLowerCase() }) // sorted alphabatically
          setDefaultCategorySelection()
        }
      }
      else if (npsWidgetTypeId == 12) {
        if (typeof fieldVm.widgetDetail.nsEngCategories !== 'undefined' && fieldVm.widgetDetail.nsEngCategories !== null) {
          fieldVm.anccCategories = _.sortBy(fieldVm.widgetDetail.nsEngCategories, function (category) { return category.name.toLowerCase() }) // sorted alphabatically
          setDefaultCategorySelection()
        }
      }
    }

    function setDefaultCategorySelection () {
      var categories = fieldVm.anccCategories
      var categorySelectedCount = 0
      var categorySelected = []

      categories.forEach(function (category) {
        if (categorySelectedCount < categories.length) {
          category.selected = true
          categorySelected.push(category)
          categorySelectedCount++
          return true
        } else {
          return false
        }
      })

      if (fieldVm.anccCategories.length == categorySelected.length)
        chkCategoryAll.checked = true
      else
        chkCategoryAll.checked = false

      saveCategories(categorySelected)
    }

    fieldVm.checkChanged = function (node) {
      var categories = fieldVm.anccCategories
      var categorySelected = []

      if (categories) {
        categories.forEach(function (category) {
          if (category.selected === true) {
            categorySelected.push(category)
          }
        })
      }

      if (fieldVm.anccCategories.length == categorySelected.length)
        chkCategoryAll.checked = true
      else
        chkCategoryAll.checked = false

      saveCategories(categorySelected)
    }

    function saveCategories (categorySelected) {
      anccCategoryService.anccCategoryList = fieldVm.anccCategories
      anccCategoryService.anccCategorySelected = categorySelected
      $rootScope.$broadcast('magnet-ancc-categories-selection-changed', anccCategoryService)
    }

    fieldVm.selectDeselectAllCheckChanged = function (node) {
      if (chkCategoryAll.checked === true)
        fieldVm.selectAllCta(fieldVm.anccCategories)
      else
        fieldVm.deSelectAllCta(fieldVm.anccCategories)

      fieldVm.checkChanged(fieldVm.anccCategories)
    }

    fieldVm.selectAllCta = function (ivhModel) {
      ivhTreeviewMgr.selectAll(ivhModel)
    }

    fieldVm.deSelectAllCta = function (ivhModel) {
      ivhTreeviewMgr.deselectAll(ivhModel);
    }

    $scope.$on('nsat-unit-perf-scent-reset', function (event, nurseSatisfactionUnitPerfScentService) {
      var categoriesToMatch = nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected
      if (typeof categoriesToMatch !== 'undefined' && categoriesToMatch !== null)
        resetFieldCategories(categoriesToMatch)
    }, true)

    $scope.$on('nsat-engagement-unit-perf-scent-reset', function (event, nsatEngagementUnitPerfScentService) {
      var categoriesToMatch = nsatEngagementUnitPerfScentService.prevAnccCategorySelected
      if (typeof categoriesToMatch !== 'undefined' && categoriesToMatch !== null)
        resetFieldCategories(categoriesToMatch)
    }, true)

    function resetFieldCategories (categoriesToMatch) {
      fieldVm.deSelectAllCta(fieldVm.anccCategories)
      var categories = fieldVm.anccCategories
      var prevAnccCategories = categoriesToMatch

      prevAnccCategories.forEach(function (prevAnccCategory) {
        categories.some(function (category) {
          if (category.id === prevAnccCategory.id) {
            category.selected = true
            return true
          } else {
            return false
          }
        })
      })

      if (categories.length == prevAnccCategories.length)
        chkCategoryAll.checked = true
      else
        chkCategoryAll.checked = false

      anccCategoryService.anccCategoryList = fieldVm.anccCategories
      anccCategoryService.anccCategorySelected = categoriesToMatch
    }
  }])
