'use strict'

angular.module('properties.surveyItemGroup', [])
  .factory('surveyItemGroupProperty', [
    '_',
    function (_) {
      var property = {}

      property.reset = function () {
        property.serviceId = null
        property.surveyItemGroupId = null
      }

      var surveyItemGroups = [
        { id: 1, label: 'Press Ganey' },
        { id: 2, label: 'CAHPS' },
        { id: 3, label: 'Press Ganey and CAHPS' }
      ]

      property.value = function () {
        return _.findWhere(surveyItemGroups, { id: property.surveyItemGroupId })
      }

      property.setSurveyItemGroupId = function (pressGaneyChecked, cahpsChecked) {
        if (pressGaneyChecked && cahpsChecked) {
          property.surveyItemGroupId = 3
        } else if (pressGaneyChecked) {
          property.surveyItemGroupId = 1
        } else if (cahpsChecked) {
          property.surveyItemGroupId = 2
        } else {
          property.surveyItemGroupId = null
        }

        console.log(JSON.stringify(property.value()))
      }

      return property
    }])
