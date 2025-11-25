angular.module('gidModule.service', [
  'utilityModule.metrics',
  'utilityModule.arrays',
  'utilityModule.moment',
  'fieldPeerGroupModule.service'
]).factory('gidService', [
  '$filter',
  'metrics',
  'moment',
  '_',
  'fieldPeerGroupService',
  function ($filter, metrics, moment, _, fieldPeerGroupService) {
    const PG_STANDARD = 3
    const PG_CUSTOM = 4
    const CAHPS_GLOBAL = 6
    const CAHPS = 7
    const DAGGER = '\u2020'

    function isCahpsOrPgQuestion (surveyItemType) {
      return surveyItemType === 'CAHPS Question' || surveyItemType === 'PG Question'
    }

    function getDateType (widgetDetail) {
      if (widgetDetail.dateType.name === 'ReceivedDate') {
        return 'Received Date'
      } else {
        return widgetDetail.dateType.name
      }
    }

    function getSurveyItemType (itemTypeId) {
      if (itemTypeId === CAHPS_GLOBAL || itemTypeId === CAHPS) {
        return 'CAHPS'
      } else if (itemTypeId === PG_STANDARD || itemTypeId === PG_CUSTOM) {
        return 'PG'
      } else {
        return ''
      }
    }

    function formatQuestionText (question, questionType) {
      if (questionType === PG_CUSTOM) {
        return question + ' ' + DAGGER
      }

      return question
    }

    return {
      isCahpsOrPgQuestion: isCahpsOrPgQuestion,
      getDateType: getDateType,
      getSurveyItemType: getSurveyItemType,
      formatQuestionText: formatQuestionText
    }
  }
])
