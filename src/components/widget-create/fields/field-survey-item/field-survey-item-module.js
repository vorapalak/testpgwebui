angular.module('fieldSurveyItemModule', [
  'fieldSurveyItemModule.controller',
  'fieldSurveyItemModule.directive'
])
.config([
  'ivhTreeviewOptionsProvider',
  '$provide',
  function (ivhTreeviewOptionsProvider, $provide) {
    ivhTreeviewOptionsProvider.set({
      useCheckboxes: true,
      expandToDepth: 1,
      twistieCollapsedTpl: '<span class="glyphicon glyphicon-chevron-right"></span>',
      twistieExpandedTpl: '<span class="glyphicon glyphicon-chevron-down"></span>',
      twistieLeafTpl: '',
      validate: false,
      childrenAttribute: 'surveyItems'
    })
  }]
)

