describe('gidModule.Service', function () {
  var target, moment, metrics, $filter, formatNumber, fieldPeerGroupService
  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  beforeEach(module('gidModule.service'))

  beforeEach(module(function ($provide) {
    moment = spy()
    metrics = spyObj('metrics', ['isScore', 'isRank'])
    formatNumber = spy()
    fieldPeerGroupService = spyObj('fieldPeerGroupService', ['getPeerGroupNFromData', 'peerGroupNlessThanValueCompared'])
    $filter = spy().and.returnValue(formatNumber)
    $provide.value('moment', moment)
    $provide.value('metrics', metrics)
    $provide.value('$filter', $filter)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
  }))

  beforeEach(inject(function (gidService) {
    target = gidService
  }))

  describe('isCahpsOrPgQuestion (surveyItemType)', function () {
    checkerScenario('isCahpsOrPgQuestion', 'CAHPS Question', true)
    checkerScenario('isCahpsOrPgQuestion', 'PG Question', true)
  })

  describe('getDateType (widgetDetail)', function () {
    var mockWidgetDetail
    beforeEach(function () {
      mockWidgetDetail = {
        'dateType': {
          'id': 1,
          'label': null,
          'name': 'Received Date'
        }
      }
    })

    it('should return ReceivedDate', function () {
      expect(target.getDateType(mockWidgetDetail)).toBe('Received Date')
    })
  })

  describe('getSurveyItemType (surveyItemTypeId)', function () {
    checkerScenario('getSurveyItemType', 3, 'PG')
    checkerScenario('getSurveyItemType', 4, 'PG')
    checkerScenario('getSurveyItemType', 6, 'CAHPS')
    checkerScenario('getSurveyItemType', 7, 'CAHPS')
    checkerScenario('getSurveyItemType', 42, '')
  })

  describe('formatQuestionText(question, questionType)', function () {
    it('should return question text unchanged for PG standard questions', function () {
      var expectedText = 'What is your favorite color?'
      var result = target.formatQuestionText(expectedText, 3)
      expect(result).toBe(expectedText)
    })

    it('should return modified question text for PG custom questions', function () {
      var originalText = 'What is your quest?'
      var expectedText = originalText + ' \u2020'
      var result = target.formatQuestionText(originalText, 4)
      expect(result).toBe(expectedText)
    })
  })
  function checkerScenario (method, argument, expected) {
    describe('when ' + method + ' is "' + argument + '"', function () {
      it('should return ' + expected, function () {
        expect(target[method](argument)).toBe(expected)
      })
    })
  }
})
