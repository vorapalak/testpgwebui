'use strict'

angular.module('screens.surveyItemGroup.component', [])
  .component('screensSurveyItemGroup', {
    templateUrl: 'components/widget-create/screens/survey-item-group/survey-item-group.html',
    controller: [
      '$scope',
      'surveyItemGroupProperty',
      'wizardFooterService',
      function (scope, surveyItemGroupProperty, footer) {
        var ctrl = this

        ctrl.surveyItemGroupProperty = surveyItemGroupProperty

        ctrl.$onInit = function () {
          scope.$watch('$ctrl.surveyItemGroupProperty', function () {
            footer.nextShow = !!ctrl.surveyItemGroupProperty.surveyItemGroupId
          }, true)
        }
      }]
  })
