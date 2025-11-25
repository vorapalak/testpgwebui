angular.module('fieldSurveyItemModule.directive', [])
.directive('fieldSurveyItem', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-survey-item/field-survey-item.html',
    scope: {
      'singleSelect': '@'
    },
    controller: 'FieldSurveyItemController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])
