'use strict'

angular.module('fields.surveyItemGroup.component', [])
  .component('fieldsSurveyItemGroup', {
    templateUrl: 'components/widget-create/fields/survey-item-group/survey-item-group.html',
    controller: [
      '$scope',
      'globalMessagesService',
      'serviceApi',
      'serviceSiteProperty',
      'surveyItemGroupProperty',
      'surveyItemProperty',
      function (scope, messages, serviceApi, serviceSiteProperty, surveyItemGroupProperty, surveyItemProperty) {
        var ctrl = this

        function validate() {
          return validateSurveyItemGroupProperty() &&
            validateSurveyItemProperty()
        }

        function validateSurveyItemGroupProperty() {
          return surveyItemGroupProperty.surveyItemGroupId &&
            surveyItemGroupProperty.serviceId === serviceSiteProperty.serviceSelected.serviceId
        }

        function validateSurveyItemProperty() {
          return surveyItemProperty.surveyItemList &&
            surveyItemProperty.surveyItemList.serviceId === serviceSiteProperty.serviceSelected.serviceId
        }

        function isPressGaney(surveyItemGroupId) {
          return surveyItemGroupId === 1 || surveyItemGroupId === 3
        }

        function isCahps(surveyItemGroupId) {
          return surveyItemGroupId === 2 || surveyItemGroupId === 3
        }

        function hasPressGaney() {
          return surveyItemProperty.surveyItemList.pressGaneySurveyItems.length > 0
        }

        function hasCahps() {
          return surveyItemProperty.surveyItemList.cahpsSurveyItems.length > 0
        }

        function restore() {
          scope.showPressGaney = hasPressGaney()
          scope.showCahps = hasCahps()

          var surveyItemGroupId = surveyItemGroupProperty.surveyItemGroupId

          scope.pressGaneyChecked = isPressGaney(surveyItemGroupId)
          scope.cahpsChecked = isCahps(surveyItemGroupId)
        }

        ctrl.change = function () {
          surveyItemGroupProperty.setSurveyItemGroupId(scope.pressGaneyChecked, scope.cahpsChecked)
        }

        function initializeSurveyItemProperty(surveyItemList) {
          surveyItemProperty.surveyItemList = surveyItemList
          surveyItemProperty.surveyItemList.serviceId = serviceSiteProperty.serviceSelected.serviceId
          surveyItemProperty.surveyItemPgSelected = []
          surveyItemProperty.surveyItemCahpsSelected = []
        }

        function successCallback(result) {
          var surveyItemList = result.response

          initializeSurveyItemProperty(surveyItemList)

          if (validateSurveyItemGroupProperty()) {
            restore()
          } else {
            scope.showPressGaney = hasPressGaney()
            scope.showCahps = hasCahps()

            surveyItemGroupProperty.serviceId = serviceSiteProperty.serviceSelected.serviceId
            scope.pressGaneyChecked = scope.showPressGaney
            scope.cahpsChecked = scope.showCahps

            ctrl.change()
          }
        }

        function errorCallback(reason) {
          messages.addMessage('An error occured while retrieving survey items. Please try again.', JSON.stringify(reason))
        }

        ctrl.$onInit = function () {
          if (validate()) {
            restore()
          } else {
            serviceApi.getSurveyItems({
              serviceId: serviceSiteProperty.serviceSelected.serviceId,
              actionName: 'SurveyItems'
            }).$promise.then(successCallback, errorCallback)
          }
        }
      }
    ]
  })
