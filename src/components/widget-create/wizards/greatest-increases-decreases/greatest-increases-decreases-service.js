'use strict'

angular.module('wizards.greatestIncreasesDecreases.service', [])
  .factory('wizardsGreatestIncreasesDecreasesService', [
    function () {
      var wizard = {}

      wizard.screens = [
        'screen-name',
        'screens-survey-item-group',
        'screens-date-time-frame',
        'screens-metric'
      ]

      var activeId = 0

      wizard.next = function () {
        activeId++
        wizard.setActiveScreen(activeId)
      }

      wizard.previous = function () {
        activeId--
        wizard.setActiveScreen(activeId)
      }

      wizard.resetScreen = function () {
        activeId = 0
        wizard.setActiveScreen(activeId)
      }

      wizard.setActiveScreen = function (id) {
        activeId = id
        wizard.activeScreen = wizard.screens[id]
      }

      wizard.setActiveScreen(activeId)

      return wizard
    }])
