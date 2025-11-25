'use strict'

angular.module('wizards.greatestIncreasesDecreases.component', ['wizards.greatestIncreasesDecreases.service'])
  .component('wizardsGreatestIncreasesDecreases', {
    templateUrl: 'components/widget-create/wizards/greatest-increases-decreases/greatest-increases-decreases.html',
    controller: [
      '$scope',
      'wizardsGreatestIncreasesDecreasesService',
      function (scope, wizard) {
        var ctrl = this

        ctrl.wizard = wizard

        ctrl.$onInit = function () {
          wizard.setActiveScreen(0)

          scope.$watch('$ctrl.wizard', function () {
            ctrl.activeScreen = wizard.activeScreen
          }, true)
        }
      }
    ]
  })
