describe('chart.breakoutComparison.service', function () {
  var target,
    $filter,
    mockMetrics,
    mockQuestions,
    twoDecimalPointNumber,
    peergroup,
    states

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  beforeEach(module('chart.breakoutComparison.service', function ($provide) {
    $filter = spy()
    twoDecimalPointNumber = spy()
    mockMetrics = spyObj('metrics', [
      'isTopBoxRank',
      'isTopBoxScore',
      'isMeanScore',
      'isMeanRank',
      'isScore',
      'isRank'
    ])
    mockQuestions = spyObj('questions', ['isPG', 'isCahps'])
    peergroup = spyObj('peergroup', ['hasNLessThanMinimumN'])

    $filter.and.callFake(function (name) {
      switch (name) {
        case 'twoDecimalPointNumber':
          return twoDecimalPointNumber
        default:
          throw new Error('no spy configured for filter ' + name)
      }
    })

    $provide.value('$filter', $filter)
    $provide.value('metrics', mockMetrics)
    $provide.value('questions', mockQuestions)
    $provide.value('peergroup', peergroup)
  }))

  beforeEach(inject(function (breakoutComparisonService, widgetState) {
    target = breakoutComparisonService
    states = widgetState
  }))

  describe('getSurveyItemTypeName', function () {
    describe('when surveyItemTypeId === 1', function () {
      it('should return Press Ganey Overall', function () {
        expect(target.getSurveyItemTypeName(1)).toBe('Press Ganey Overall')
      })
    })
    describe('when surveyItemTypeId === 2', function () {
      it('should return Press Ganey Section', function () {
        expect(target.getSurveyItemTypeName(2)).toBe('Press Ganey Section')
      })
    })
    describe('when surveyItemTypeId === 3', function () {
      it('should return Press Ganey Standard Question', function () {
        expect(target.getSurveyItemTypeName(3)).toBe('Press Ganey Standard Question')
      })
    })
    describe('when surveyItemTypeId === 4', function () {
      it('should return Press Ganey Custom Question', function () {
        expect(target.getSurveyItemTypeName(4)).toBe('Press Ganey Custom Question')
      })
    })
    describe('when surveyItemTypeId === 5', function () {
      it('should return CAHPS Domain', function () {
        expect(target.getSurveyItemTypeName(5)).toBe('CAHPS Domain')
      })
    })
    describe('when surveyItemTypeId === 6', function () {
      it('should return CAHPS Global Question', function () {
        expect(target.getSurveyItemTypeName(6)).toBe('CAHPS Global Question')
      })
    })
    describe('when surveyItemTypeId === 7', function () {
      it('should return CAHPS Question', function () {
        expect(target.getSurveyItemTypeName(7)).toBe('CAHPS Question')
      })
    })
    describe('when surveyItemTypeId === 8', function () {
      it('should return CAHPS About You Question', function () {
        expect(target.getSurveyItemTypeName(8)).toBe('CAHPS About You Question')
      })
    })
    describe('when surveyItemTypeId === 9', function () {
      it('should return CAHPS Screener Question', function () {
        expect(target.getSurveyItemTypeName(9)).toBe('CAHPS Screener Question')
      })
    })
    describe('when surveyItemTypeId is not mapped', function () {
      it('should return null', function () {
        expect(target.getSurveyItemTypeName(10)).toBe(null)
      })
    })
  })

  describe('configureChartOptions', function () {
    var options
    beforeEach(function () {
      target.numberOfDecimals = 2
      options = {
        tooltip: {
          valueDecimals: null
        },
        yAxis: [{
          title: {
            text: null,
            offset: null,
            margin: null
          },
          labels: {
            format: null
          }
        }]
      }
    })
    describe('when metric is Top Box Rank', function () {
      beforeEach(function () {
        mockMetrics.isTopBoxRank.and.returnValue(true)
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isMeanScore.and.returnValue(false)
        mockMetrics.isMeanRank.and.returnValue(false)
        target.configureChartOptions(options, { name: 'TopBoxRank' })
      })
      it('should configure options with TopBoxRank details', function () {
        expect(options.tooltip.valueDecimals).toBe(0)
        expect(options.yAxis[0].title.text).toBe('Top Box Rank')
        expect(options.yAxis[0].title.offset).toBe(53)
        expect(options.yAxis[0].title.margin).toBe(1)
        expect(options.yAxis[0].labels.format).toBe('{value}')
      })
    })
    describe('when metric is Top Box Score', function () {
      beforeEach(function () {
        mockMetrics.isTopBoxRank.and.returnValue(false)
        mockMetrics.isTopBoxScore.and.returnValue(true)
        mockMetrics.isMeanScore.and.returnValue(false)
        mockMetrics.isMeanRank.and.returnValue(false)
        target.configureChartOptions(options, { name: 'TopBoxScore' })
      })
      it('should configure options with TopBoxScore details', function () {
        expect(options.tooltip.valueDecimals).toBe(target.numberOfDecimals)
        expect(options.yAxis[0].title.text).toBe('Top Box Score')
        expect(options.yAxis[0].title.offset).toBe(50)
        expect(options.yAxis[0].title.margin).toBe(1)
        expect(options.yAxis[0].labels.format).toBe('{value}%')
      })
    })
    describe('when metric is Mean Score', function () {
      beforeEach(function () {
        mockMetrics.isTopBoxRank.and.returnValue(false)
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isMeanScore.and.returnValue(true)
        mockMetrics.isMeanRank.and.returnValue(false)
        target.configureChartOptions(options, { name: 'MeanScore' })
      })
      it('should configure options with MeanScore details', function () {
        expect(options.tooltip.valueDecimals).toBe(target.numberOfDecimals)
        expect(options.yAxis[0].title.text).toBe('Mean Score')
        expect(options.yAxis[0].title.offset).toBe(67)
        expect(options.yAxis[0].title.margin).toBe(1)
        expect(options.yAxis[0].labels.format).toBe('{value}')
      })
    })
    describe('when metric is Mean Rank', function () {
      beforeEach(function () {
        mockMetrics.isTopBoxRank.and.returnValue(false)
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isMeanScore.and.returnValue(false)
        mockMetrics.isMeanRank.and.returnValue(true)
        target.configureChartOptions(options, { name: 'MeanRank' })
      })
      it('should configure options with MeanRank details', function () {
        expect(options.tooltip.valueDecimals).toBe(0)
        expect(options.yAxis[0].title.text).toBe('Mean Rank')
        expect(options.yAxis[0].title.offset).toBe(69)
        expect(options.yAxis[0].title.margin).toBe(1)
        expect(options.yAxis[0].labels.format).toBe('{value}')
      })
    })
  })

  describe('getSurveyItemType', function () {
    describe('when surveyItemType is PG', function () {
      beforeEach(function () {
        mockQuestions.isPG.and.returnValue(true)
        mockQuestions.isCahps.and.returnValue(false)
      })
      it('should return PG Survey Item', function () {
        expect(target.getSurveyItemType('PG')).toBe('PG Survey Item')
      })
    })
    describe('when surveyItemType is Cahps', function () {
      beforeEach(function () {
        mockQuestions.isPG.and.returnValue(false)
        mockQuestions.isCahps.and.returnValue(true)
      })
      it('should return CAHPS Survey Item', function () {
        expect(target.getSurveyItemType('Cahps')).toBe('CAHPS Survey Item')
      })
    })
  })

  describe('getMetricDataPoint', function () {
    var mockSurveyItem,
      mockScore,
      mockRank

    beforeEach(function () {
      mockScore = {}
      mockRank = {}
      mockSurveyItem = {
        score: mockScore,
        rank: mockRank
      }
    })

    describe('when metric isScore', function () {
      beforeEach(function () {
        mockMetrics.isScore.and.returnValue(true)
        mockMetrics.isRank.and.returnValue(false)
      })
      it('should return surveyItem.score', function () {
        expect(target.getMetricDataPoint({ name: 'TopBoxScore' }, mockSurveyItem)).toBe(mockScore)
        expect(target.getMetricDataPoint({ name: 'MeanScore' }, mockSurveyItem)).toBe(mockScore)
      })
    })

    describe('when metric isRank', function () {
      beforeEach(function () {
        mockMetrics.isScore.and.returnValue(false)
        mockMetrics.isRank.and.returnValue(true)
      })
      it('should return surveyItem.rank', function () {
        expect(target.getMetricDataPoint({ name: 'TopBoxRank' }, mockSurveyItem)).toBe(mockRank)
        expect(target.getMetricDataPoint({ name: 'MeanRank' }, mockSurveyItem)).toBe(mockRank)
      })
    })
  })

  describe('getFormatter', function () {
    describe('when there is noData', function () {
      var seriesPoint
      beforeEach(function () {
        seriesPoint = {
          noData: true,
          metric: null
        }
      })
      describe('metric is score', function () {
        beforeEach(function () {
          mockMetrics.isScore.and.returnValue(true)
          mockMetrics.isRank.and.returnValue(false)
        })
        it('should return the right score label', function () {
          expect(target.getFormatter(seriesPoint)).toBe('Score: 0.00')
        })
      })
      describe('metric is rank', function () {
        beforeEach(function () {
          mockMetrics.isScore.and.returnValue(false)
          mockMetrics.isRank.and.returnValue(true)
        })
        it('should return the right rank label', function () {
          expect(target.getFormatter(seriesPoint)).toBe('Rank: 0')
        })
      })
    })
  })

  describe('getTooltip', function () {
    describe('when metric is top box rank and no data is true', function () {
      var seriesPoint
      var result
      beforeEach(function () {
        seriesPoint = {
          siteName: '',
          unitName: '',
          y: 10,
          noData: true,
          metric: {
            label: 'Top Box Rank'
          },
          nVal: 0,
          NVal: 0
        }
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isRank.and.returnValue(true)
        mockMetrics.isMeanScore.and.returnValue(false)
        result = target.getTooltip(seriesPoint)
      })
      it('should return metric label top box rank and rank zero', function () {
        var expected = ' Site: <strong>' + seriesPoint.siteName + '</strong> <br/>Unit: <strong>' + seriesPoint.unitName + '</strong> <br/>' + 'Top Box Rank' + ': <strong>' + '0' + '</strong> <br/>n = <strong>' + seriesPoint.nVal + '</strong>' + '<br/>' + seriesPoint.NVal
        expect(mockMetrics.isRank).toHaveBeenCalledWith(seriesPoint.metric)
        expect(result).toBe(expected)
      })
    })

    describe('when metric is top box rank and no data is false', function () {
      var seriesPoint
      var result
      beforeEach(function () {
        seriesPoint = {
          siteName: '',
          unitName: '',
          y: 10,
          noData: false,
          metric: {
            label: 'Top Box Rank'
          },
          nVal: 0,
          NVal: 0
        }
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isRank.and.returnValue(true)
        mockMetrics.isMeanScore.and.returnValue(false)
        result = target.getTooltip(seriesPoint)
      })
      it('should return metric label top box rank and rank zero', function () {
        var expected = ' Site: <strong>' + seriesPoint.siteName + '</strong> <br/>Unit: <strong>' + seriesPoint.unitName + '</strong> <br/>' + 'Top Box Rank' + ': <strong>' + '10' + '</strong> <br/>n = <strong>' + seriesPoint.nVal + '</strong>' + '<br/>' + seriesPoint.NVal
        expect(mockMetrics.isRank).toHaveBeenCalledWith(seriesPoint.metric)
        expect(result).toBe(expected)
      })
    })
    describe('when metric is mean rank and no data is true', function () {
      var seriesPoint
      var result
      beforeEach(function () {
        seriesPoint = {
          siteName: '',
          unitName: '',
          y: 10,
          noData: true,
          metric: {
            label: 'Mean Rank'
          },
          nVal: 0,
          NVal: 0
        }
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isRank.and.returnValue(true)
        mockMetrics.isMeanScore.and.returnValue(false)
        result = target.getTooltip(seriesPoint)
      })
      it('should return metric label top box rank and rank zero', function () {
        var expected = ' Site: <strong>' + seriesPoint.siteName + '</strong> <br/>Unit: <strong>' + seriesPoint.unitName + '</strong> <br/>' + 'Mean Rank' + ': <strong>' + '0' + '</strong> <br/>n = <strong>' + seriesPoint.nVal + '</strong>' + '<br/>' + seriesPoint.NVal
        expect(mockMetrics.isRank).toHaveBeenCalledWith(seriesPoint.metric)
        expect(result).toBe(expected)
      })
    })
    describe('when metric is mean rank and no data is false', function () {
      var seriesPoint
      var result
      beforeEach(function () {
        seriesPoint = {
          siteName: '',
          unitName: '',
          y: 10,
          noData: false,
          metric: {
            label: 'Mean Rank'
          },
          nVal: 0,
          NVal: 0
        }
        mockMetrics.isTopBoxScore.and.returnValue(false)
        mockMetrics.isRank.and.returnValue(true)
        mockMetrics.isMeanScore.and.returnValue(false)
        result = target.getTooltip(seriesPoint)
      })
      it('should return metric label top box rank and rank zero', function () {
        var expected = ' Site: <strong>' + seriesPoint.siteName + '</strong> <br/>Unit: <strong>' + seriesPoint.unitName + '</strong> <br/>' + 'Mean Rank' + ': <strong>' + '10' + '</strong> <br/>n = <strong>' + seriesPoint.nVal + '</strong>' + '<br/>' + seriesPoint.NVal
        expect(mockMetrics.isRank).toHaveBeenCalledWith(seriesPoint.metric)
        expect(result).toBe(expected)
      })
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
          result = target.calculateEndState(vm)
        })

        it('should return state: ' + expectedState, function () {
          expect(result.state).toBe(states[expectedState])
        })
      })
    }
  })
})
