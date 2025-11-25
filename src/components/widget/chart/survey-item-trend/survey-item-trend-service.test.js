describe('chart.surveyItemTrend.service', function () {
  var service, filterMock, titleCaseMock, metricsMock, metricPointFormatMock, peergroup, states

  beforeEach(module('chart.surveyItemTrend.service'))

  beforeEach(module(function ($provide) {
    titleCaseMock = jasmine.createSpy()
    filterMock = jasmine.createSpy().and.returnValue(titleCaseMock)
    peergroup = jasmine.createSpyObj('peergroup', ['hasNLessThanMinimumN'])

    metricsMock = jasmine.createSpyObj('metrics', [
      'isScore',
      'isRank',
      'isMeanScore',
      'isMeanRank',
      'isTopBoxScore',
      'isTopBoxRank'
    ])

    metricPointFormatMock = jasmine.createSpyObj('metricPointFormat', [
      'rank', 'meanScore', 'topBoxScore'
    ])

    $provide.value('$filter', filterMock)
    $provide.value('metrics', metricsMock)
    $provide.value('surveyItemTrendServiceMetricPointFormat', metricPointFormatMock)
    $provide.value('peergroup', peergroup)
  }))

  beforeEach(inject(function (surveyItemTrendService, widgetState) {
    service = surveyItemTrendService
    states = widgetState
  }))

  describe('hasSurveyItemDataAvailable (metric, resultCount, nullScoresCount, nullRanksCount)',
    function () {
      var metric = {}
      var result

      describe('and metric is a score metric', function () {
        beforeEach(function () {
          metricsMock.isScore.and.returnValue(true)
        })

        scenario(4, 2, 0, true)
        scenario(2, 4, 0, false)
        scenario(4, 4, 0, false)
      })

      describe('and metric is NOT a score metric', function () {
        beforeEach(function () {
          metricsMock.isScore.and.returnValue(false)
        })

        scenario(4, 0, 2, true)
        scenario(2, 0, 4, false)
        scenario(4, 0, 4, false)
      })

      function scenario (resultCount, nullScoresCount, nullRanksCount, expected) {
        describe('and resultCount is ' + resultCount + ' and nullScoresCount is ' +
        nullScoresCount + ' and nullRanksCount is ' + nullRanksCount, function () {
          beforeEach(function () {
            result = service.hasSurveyDataAvailable(
              metric,
              resultCount,
              nullScoresCount,
              nullRanksCount
            )
          })

          it('should check if it\'s a score metric', function () {
            expect(metricsMock.isScore).toHaveBeenCalledWith(metric)
          })

          it('should return ' + expected, function () {
            expect(result).toBe(expected)
          })
        })
      }
    }
  )

  describe('getMetricDecimalPlaces (metric)', function () {
    var metric = {}
    var result

    describe('and metric is a rank metric', function () {
      beforeEach(function () {
        metricsMock.isRank.and.returnValue(true)
        result = service.getMetricDecimalPlaces(metric)
      })

      it('should return 0', function () {
        expect(result).toBe(0)
      })

      assertIsRankCalled()
    })

    describe('and metric is NOT a rank metric', function () {
      beforeEach(function () {
        metricsMock.isRank.and.returnValue(false)
        result = service.getMetricDecimalPlaces(metric)
      })

      it('should return 2', function () {
        expect(result).toBe(2)
      })

      assertIsRankCalled()
    })

    function assertIsRankCalled () {
      it('should check if metric is a rank metric', function () {
        expect(metricsMock.isRank).toHaveBeenCalledWith(metric)
      })
    }
  })

  describe('getMetricFormat (metric)', function () {
    var metric = {}
    var result

    describe('and metric is TopBoxScore', function () {
      beforeEach(function () {
        metricsMock.isTopBoxScore.and.returnValue(true)
        result = service.getMetricFormat(metric)
      })

      it('should return "{value}%"', function () {
        expect(result).toBe('{value}%')
      })
    })

    describe('and metric is NOT TopBoxScore', function () {
      beforeEach(function () {
        metricsMock.isTopBoxScore.and.returnValue(false)
        result = service.getMetricFormat(metric)
      })

      it('should return "{value}"', function () {
        expect(result).toBe('{value}')
      })
    })
  })

  describe('getPointFormat (metric)', function () {
    var metricLabel = {}
    var rankFormat = {}
    var meanScoreFormat = {}
    var topBoxScoreFormat = {}
    var metric = {name: {}}
    var result

    beforeEach(function () {
      titleCaseMock.and.returnValue(metricLabel)
      metricPointFormatMock.rank.and.returnValue(rankFormat)
      metricPointFormatMock.meanScore.and.returnValue(meanScoreFormat)
      metricPointFormatMock.topBoxScore.and.returnValue(topBoxScoreFormat)
    })

    afterEach(function () {
      expect(titleCaseMock).toHaveBeenCalledWith(metric.name)
    })

    describe('and metric is a rank metric', function () {
      beforeEach(function () {
        metricsMock.isRank.and.returnValue(true)
        result = service.getPointFormat(metric)
      })

      it('should get rank point format', function () {
        expect(metricPointFormatMock.rank).toHaveBeenCalledWith(metricLabel)
      })

      it('should return a rank point format', function () {
        expect(result).toBe(rankFormat)
      })
    })

    describe('and metric is a mean score metric', function () {
      beforeEach(function () {
        metricsMock.isRank.and.returnValue(false)
        metricsMock.isMeanScore.and.returnValue(true)
        result = service.getPointFormat(metric)
      })

      it('should get mean score point format', function () {
        expect(metricPointFormatMock.meanScore).toHaveBeenCalledWith(metricLabel)
      })

      it('should return a mean score point format', function () {
        expect(result).toBe(meanScoreFormat)
      })
    })

    describe('and metric is a toppox score metric', function () {
      beforeEach(function () {
        metricsMock.isRank.and.returnValue(false)
        metricsMock.isMeanScore.and.returnValue(false)
        result = service.getPointFormat(metric)
      })

      it('should get topbox score point format', function () {
        expect(metricPointFormatMock.topBoxScore).toHaveBeenCalledWith(metricLabel)
      })

      it('should return a topbox score point format', function () {
        expect(result).toBe(topBoxScoreFormat)
      })
    })
  })

  describe('getAxisLabelOffset (label)', function () {
    scenario('Top Box Score', -39)
    scenario('Top Box Rank', -36)
    scenario('Mean Score', -30)
    scenario('Mean Rank', -27)

    function scenario (label, offset) {
      var result

      describe('and label is "' + label + '"', function () {
        beforeEach(function () {
          result = service.getAxisLabelOffset(label)
        })

        it('should return ' + offset, function () {
          expect(result).toBe(offset)
        })
      })
    }
  })

  describe('showHideQuestion', function () {
    var chart, question1, question3, question4, serie1, serie2, serie3
    var question1Text = 'Helpfullness of first person'
    var question2Text = 'PG Standard Overall'
    var question3Text = 'Waiting time to see doctor'
    var question4Text = 'Missing question in series'
    var hideSpy = jasmine.createSpy('hide')
    var showSpy = jasmine.createSpy('show')

    question1 = {
      color: 'black',
      name: question1Text,
      selected: true
    }
    question3 = {
      color: 'lightgray',
      name: question3Text,
      selected: false
    }
    question4 = {
      color: 'black',
      name: question4Text,
      selected: true
    }
    serie1 = {
      name: question1Text,
      visible: true,
      hide: hideSpy,
      show: showSpy
    }
    serie2 = {
      name: question2Text,
      visible: true,
      hide: hideSpy,
      show: showSpy
    }
    serie3 = {
      name: question3Text,
      visible: false,
      hide: hideSpy,
      show: showSpy
    }

    chart = {
      series: [ serie1, serie2, serie3 ]
    }

    it('showHideQuestionInChart: Hide first question', function () {
      service.showHideQuestionInChart(chart, question1)
      expect(question1.selected).toBe(false)
      expect(question1.color).toBe('lightgray')
      expect(chart.series[0].hide).toHaveBeenCalled()
    })

    it('showHideQuestionInChart: Display third question', function () {
      service.showHideQuestionInChart(chart, question3)
      expect(question3.selected).toBe(true)
      expect(question3.color).toBe('black')
      expect(chart.series[2].show).toHaveBeenCalled()
    })

    it('showHideQuestionInChart: No updates to fourth question', function () {
      service.showHideQuestionInChart(chart, question4)
      expect(question4.selected).toBe(true)
      expect(question4.color).toBe('black')
    })
  })

  describe('calculateEndState (vm)', function () {
    scenario({
      requestTimeout: true
    }, false, false, 'REQUEST_TIMEOUT')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: false
    }, false, false, 'NO_SITE_PERMISSIONS')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: true,
      surveyDataAvailable: false
    }, false, false, 'NO_DATA_AVAILABLE')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: true,
      surveyDataAvailable: false
    }, false, true, 'NO_DATA_AVAILABLE')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: true,
      surveyDataAvailable: false
    }, true, true, 'PEERGROUP_N_LESS_THAN_MINIMUM')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: true,
      surveyDataAvailable: true
    }, true, true, 'LOADED')

    function scenario (vm, hasResultData, hasNLessThanMinimumN, expectedState) {
      const text = 'given requestTimeout is ' + vm.requestTimeout +
        ', and hasSitesOnPermissions is ' + vm.hasSitesOnPermissions +
        ', and surveyDataAvailable is ' + vm.surveyDataAvailable +
        ', and ' + (hasResultData ? 'has' : 'does not have') + ' resultData' +
        ', and ' + (hasNLessThanMinimumN ? 'has' : 'does not have') + ' peer group N less than minimum N'

      describe(text, function () {
        var result

        beforeEach(function () {
          vm.resultData = hasResultData
          peergroup.hasNLessThanMinimumN.and.returnValue(hasNLessThanMinimumN)
          result = service.calculateEndState(vm)
        })

        it('should return state name: ' + expectedState, function () {
          expect(result.state).toBe(states[expectedState])
        })
      })
    }
  })
})
