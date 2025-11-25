'use strict'

angular.module('properties.surveyItem', [
  'utilityModule.arrays'
])
.factory('surveyItemProperty', ['_', function (_) {
  // This is where Survey Items are stored
  var surveyItemProperty = {}

  surveyItemProperty.reset = function () {
    surveyItemProperty.surveyItemList = {}

    // The surveyItems are based on this ServiceId
    surveyItemProperty.surveyItemList.serviceId = null

    surveyItemProperty.surveyItemList.cahpsSurveyItems = null
    surveyItemProperty.surveyItemList.pressGaneySurveyItems = null

    surveyItemProperty.surveyItemPgSelected = null
    surveyItemProperty.surveyItemCahpsSelected = null
  }

  surveyItemProperty.getSelectedSurveyItems = function () {
    return {
      pressGaneySurveyItems: getOnlySelectedItems(surveyItemProperty.surveyItemPgSelected),
      cahpsSurveyItems: getOnlySelectedItems(surveyItemProperty.surveyItemCahpsSelected)
    }
  }

  surveyItemProperty.getSurveyItemTypeIds = function () {
    var surveyItemsSelected = surveyItemProperty.getSelectedSurveyItems()

    var typeIdsCahps = surveyItemTypeIdMapper(surveyItemsSelected.cahpsSurveyItems)
    var typeIdsPg = surveyItemTypeIdMapper(surveyItemsSelected.pressGaneySurveyItems)
    var typeIds = typeIdsCahps.concat(typeIdsPg)

    function surveyItemTypeIdMapper (sectionContainerArray) {
      return _.map(sectionContainerArray, function (sectionContainer) {
        // Get the surceyItemTypeId from the FIRST surveyItem of each sectionContainer
        return _.pluck([sectionContainer.surveyItems[0]], 'surveyItemTypeId')[0]
      })
    }

    return _.uniq(typeIds)
  }

  return surveyItemProperty

  function getOnlySelectedItems (surveyItemsInput) {
    var selectedSurveyItems = []

    surveyItemsInput.forEach(function (sectionContainer) {
      // If parent selected push it
      if (sectionContainer.selected === true) {
        selectedSurveyItems.push(sectionContainer)
      // If not, do deep search
      } else {
        var childItemListSelected = []
        sectionContainer.surveyItems.forEach(function (childItem) {
          if (childItem.selected === true) {
            childItemListSelected.push(childItem)
          }
        })

        // Push the item only if its childItemsListSelected has any values
        if (childItemListSelected.length > 0) {
          var newSectionContainer = angular.copy(sectionContainer)
          newSectionContainer.surveyItems = childItemListSelected
          selectedSurveyItems.push(newSectionContainer)
        }
      }
    })

    return selectedSurveyItems
  }
}])
