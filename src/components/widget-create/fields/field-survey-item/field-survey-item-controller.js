angular.module('fieldSurveyItemModule.controller', [
  'utilityModule'
])
.controller('FieldSurveyItemController', [
  'surveyItemProperty',
  '$scope',
  'serviceApi',
  'serviceSiteProperty',
  'globalMessagesService',
  'widgetSaveService',
  'wizardContainerService',
  'ivhTreeviewMgr',
  '_',
  '$q',
  function (
    surveyItemProperty,
    $scope,
    serviceApi,
    serviceSiteProperty,
    gmService,
    widgetSaveService,
    wizardContainerService,
    ivhTreeviewMgr,
    _,
    $q
  ) {
    var fieldVm = this
    fieldVm.pgActionsEnabled = false
    fieldVm.cahpsActionsEnabled = false

    // Get Survey Items
    setSurveyItems().finally(function () {
      updateListActions()
    })

    function isSingleSelect () {
      return fieldVm.singleSelect === 'true'
    }

    function updateListActions () {
      fieldVm.pgActionsEnabled = !isSingleSelect() || !hasAnySelected(fieldVm.surveyItemListCahps)
      fieldVm.cahpsActionsEnabled = !isSingleSelect() || !hasAnySelected(fieldVm.surveyItemListPg)
    }

    function hasAnySelected (collection) {
      if (!collection) return false

      return collection.some(function (item) {
        if (item.selected) return true
        return hasAnySelected(item.surveyItems)
      })
    }

    function setSurveyItems () {
      // if the serviceId of the serviceSelected and the serviceId of surveyItems are the same
      if (serviceSiteProperty.serviceSelected.serviceId === surveyItemProperty.surveyItemList.serviceId &&
        // See if data already selected
        (surveyItemProperty.surveyItemPgSelected || surveyItemProperty.surveyItemCahpsSelected)
      ) {
        // if so, populate it
        fieldVm.surveyItemListCahps = surveyItemProperty.surveyItemCahpsSelected
        fieldVm.surveyItemListPg = surveyItemProperty.surveyItemPgSelected

        return $q.when()
      }

      return callSurveyItemsApi()
    }

    fieldVm.deSelectAllCta = function (ivhModel, surveyType) {
      if (surveyType === 'pg' && !fieldVm.pgActionsEnabled) return
      if (surveyType === 'cahps' && !fieldVm.cahpsActionsEnabled) return

      ivhTreeviewMgr.deselectAll(ivhModel)
      triggerNextValidation(surveyType)
      disableAllChildItems(false, fieldVm.surveyItemListCahps)
      disableAllChildItems(false, fieldVm.surveyItemListPg)
    }

    fieldVm.selectAllCta = function (ivhModel, surveyType) {
      ivhTreeviewMgr.selectAll(ivhModel)
      triggerNextValidation(surveyType)
      disableAllChildItems(false, fieldVm.surveyItemListCahps)
      disableAllChildItems(false, fieldVm.surveyItemListPg)
    }

    // Checked
    fieldVm.checkChanged = function (ivhNode, ivhIsSelected, ivhTree, surveyType) {
      // Single Select Only Logic
      if (isSingleSelect() === true) {
        if (ivhIsSelected === true) {
          disableAllChildItems(true, fieldVm.surveyItemListCahps)
          disableAllChildItems(true, fieldVm.surveyItemListPg)
          ivhNode.disabled = false

          // trigger validation
          saveChangedPg(fieldVm.surveyItemListPg)
          saveChangedCahps(fieldVm.surveyItemListCahps)
        } else if (ivhIsSelected === false) {
          disableAllChildItems(false, fieldVm.surveyItemListCahps)
          disableAllChildItems(false, fieldVm.surveyItemListPg)

          // trigger validation
          saveChangedPg(fieldVm.surveyItemListPg)
          saveChangedCahps(fieldVm.surveyItemListCahps)
        }
      }

      triggerNextValidation(surveyType)
    }

    function triggerNextValidation (surveyType) {
      updateListActions()
      // Save survey items to appropriate service

      if (surveyType === 'cahps') {
        saveChangedCahps(fieldVm.surveyItemListCahps)
      } else if (surveyType === 'pg') {
        saveChangedPg(fieldVm.surveyItemListPg)
      }
    }

    // When a value is checked or unchecked
    function saveChangedPg (sectionSurveyList) {
      // Check if all are deselected
      surveyItemProperty.allPgDeSelected = isAllSurveyDeSelected(sectionSurveyList)

      // save the change to model
      surveyItemProperty.surveyItemPgSelected = sectionSurveyList
    }

    // When a value is checked or unchecked
    function saveChangedCahps (sectionSurveyList) {
      // Check if all are deselected
      surveyItemProperty.allCahpsDeSelected = isAllSurveyDeSelected(sectionSurveyList)

      // save the change to model
      surveyItemProperty.surveyItemCahpsSelected = sectionSurveyList
    }

    function disableAllChildItems (disableAllStatus, collectionArray) {
      if (collectionArray.length > 0) {
        // Overall disable/enable
        if (collectionArray[0].itemName === 'Overall') {
          collectionArray[0].disabled = disableAllStatus
        }

        collectionArray.forEach(function (sectionItem) {
          sectionItem.surveyItems.forEach(function (surveyItem) {
            surveyItem.disabled = disableAllStatus
          })
        })
      }
    }

    // For singleSelect, Sections but overall will always be disabled
    function disableAllSectionCollection (disableAllStatus, collectionArray) {
      if (collectionArray.length > 0) {
        collectionArray.forEach(function (sectionItem) {
          sectionItem.disabled = disableAllStatus
        })

        // Overall disable/enable
        if (collectionArray[0].itemName === 'Overall') {
          collectionArray[0].disabled = false
        }
      }
    }

    function callSurveyItemsApi () {
      // Calling surveyItems for this serviceId
      var serviceId = serviceSiteProperty.serviceSelected.serviceId

      return serviceApi.getSurveyItems({
        'serviceId': serviceId,
        'actionName': 'SurveyItems'
      })
      // success
        .$promise.then(function (data) {
          surveyItemProperty.surveyItemList = data.response
          surveyItemProperty.surveyItemList.serviceId = serviceId

          if (isSingleSelect()) {
            disableAllSectionCollection(true, surveyItemProperty.surveyItemList.cahpsSurveyItems)
            disableAllSectionCollection(true, surveyItemProperty.surveyItemList.pressGaneySurveyItems)
          }

          // set survey list to controller
          fieldVm.surveyItemListCahps = surveyItemProperty.surveyItemList.cahpsSurveyItems
          fieldVm.surveyItemListPg = surveyItemProperty.surveyItemList.pressGaneySurveyItems

          // trigger validation
          saveChangedPg(fieldVm.surveyItemListPg)
          saveChangedCahps(fieldVm.surveyItemListCahps)

          // If edit widget
          if (!wizardContainerService.newWidget) {
            setEditWidgetValues()
          }

          // fail
        }, function () {
          gmService.addMessage('An error occured while retrieving survey items. Please try again.', 'error')
        })
    }

    function isAllSurveyDeSelected (sectionCollectionArray) {
      var allSurveyDeSelected = true

      sectionCollectionArray.every(function (sectionContainer) {
        // if the sectionContainer is selected then obviously
        // all are not deselected
        if (sectionContainer.selected === true) {
          allSurveyDeSelected = false
          return false // false on the sectionCollectionArray Every

          // if sectionContainer is not selected then
          // look deeper in each element and look for all selected false
        } else {
          allSurveyDeSelected = sectionContainer.surveyItems.every(function (item) {
            return (item.selected !== true)
          })

          return allSurveyDeSelected
        }
      })

      return allSurveyDeSelected
    }

    function setEditWidgetValues () {
      // clear everythi8ng first
      fieldVm.deSelectAllCta(fieldVm.surveyItemListPg, 'pg')
      fieldVm.deSelectAllCta(fieldVm.surveyItemListCahps, 'cahps')

      var editWidgetObject = wizardContainerService.editWidgetObject
      var surveyItemList = _.has(editWidgetObject.surveyItems === null ? null : editWidgetObject.surveyItems[0], 'surveyItemId') ? _.pluck(_.where(editWidgetObject.surveyItems, ''), 'surveyItemId') : editWidgetObject.surveyItems
      var surveyItemIdList = serviceSiteProperty.serviceChanged ? null : surveyItemList
      var sectionList = _.has(editWidgetObject.surveyItemSections === null ? null : editWidgetObject.surveyItemSections[0], 'surveyItemSectionId') ? _.pluck(_.where(editWidgetObject.surveyItemSections, ''), 'surveyItemSectionId') : editWidgetObject.surveyItemSections
      var sectionIdList = serviceSiteProperty.serviceChanged ? null : sectionList
      var overallSelected = serviceSiteProperty.serviceChanged ? false : editWidgetObject.isSurveyItemOverallSelected

      surveyItemProperty.surveyItemList.pressGaneySurveyItems.forEach(setSelection)
      surveyItemProperty.surveyItemList.cahpsSurveyItems.forEach(setSelection)

      function setSelection (item) {
        // Global item only
        if (item.itemName === 'Global') {
          if (surveyItemIdList) {
            surveyItemIdList.forEach(function (surveyItemId) {
              item.surveyItems.some(function (surveyItem) {
                if (surveyItem.surveyItemId === surveyItemId) {
                  surveyItem.selected = true
                  return true
                } else {
                  return false
                }
              })
            })
          }

          // Added this to select Global Parent
          // If any of the children are selected
          // if(atLeastOneGlobalItemSelected){
          //     item.selected = true;
          // }
          // else{
          //     item.selected = false;
          // }
        }

        if (item.itemName === 'Overall') {
          item.selected = overallSelected

          // if single and overall selected
          if (overallSelected && isSingleSelect()) {
            disableAllChildItems(true, fieldVm.surveyItemListCahps)
            disableAllChildItems(true, fieldVm.surveyItemListPg)
            item.disabled = false
          }
          // the rest
        } else {
          var childrenSelected = 0

          // Select Survey Items
          if (surveyItemIdList) {
            // Single Select needs to disable all other optionss
            if (surveyItemIdList.length === 1 && isSingleSelect()) {
              item.surveyItems.some(function (surveyItem) {
                if (surveyItem.surveyItemId === surveyItemIdList[0]) {
                  childrenSelected++
                  surveyItem.selected = true
                  disableAllChildItems(true, fieldVm.surveyItemListCahps)
                  disableAllChildItems(true, fieldVm.surveyItemListPg)
                  surveyItem.disabled = false

                  return true
                } else {
                  return false
                }
              })
              // Multiselect need more searching
            } else {
              surveyItemIdList.forEach(function (surveyItemId) {
                item.surveyItems.some(function (surveyItem) {
                  if (surveyItem.surveyItemId === surveyItemId) {
                    childrenSelected++
                    surveyItem.selected = true
                    return true
                  } else {
                    return false
                  }
                })
              })
            }
          } // end if surveyItemIdList

          // select section Ids
          if (sectionIdList) {
            sectionIdList.forEach(function (sectionId) {
              // Select sections
              if (item.surveyItems[0].isSection === true && item.surveyItems[0].surveyItemSectionId === sectionId) {
                childrenSelected++
                item.surveyItems[0].selected = true
                if (isSingleSelect()) {
                  disableAllChildItems(true, fieldVm.surveyItemListCahps)
                  disableAllChildItems(true, fieldVm.surveyItemListPg)
                  item.surveyItems[0].disabled = false
                }
              }
            })
          }

          // if section Header should be selected. AKA Select all
          if (item.surveyItems.length === childrenSelected) {
            item.selected = true
          }
        }
      }

      saveChangedPg(fieldVm.surveyItemListPg)
      saveChangedCahps(fieldVm.surveyItemListCahps)
    }
  }
])
