'use strict'

describe('summaryDataTableService', function () {
  var target, moment, metrics, $filter, formatNumber, fieldPeerGroupService, states
  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  beforeEach(module('summaryDataTableModule.service'))

  beforeEach(module(function ($provide) {
    metrics = spyObj('metrics', ['isScore', 'isRank'])
    formatNumber = spy()
    fieldPeerGroupService = spyObj('fieldPeerGroupService', ['getPeerGroupNFromData', 'peerGroupNlessThanValueCompared'])
    $filter = spy().and.returnValue(formatNumber)
    $provide.value('metrics', metrics)
    $provide.value('$filter', $filter)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
  }))

  beforeEach(inject(function (summaryDataTableService, widgetState) {
    target = summaryDataTableService
    states = widgetState
  }))

  describe('isCahpsGlobal (surveyItemType)', function () {
    checkerScenario('isCahpsGlobal', 'Global', true)
    checkerScenario('isCahpsGlobal', 'PG Overall', false)
  })

  describe('isPgOverall (surveyItemType)', function () {
    checkerScenario('isPgOverall', 'PG Overall', true)
    checkerScenario('isPgOverall', 'Global', false)
  })

  describe('isSectionOrDomain (surveyItemType)', function () {
    checkerScenario('isSectionOrDomain', 'PG Section', true)
    checkerScenario('isSectionOrDomain', 'CAHPS Domain', true)
    checkerScenario('isSectionOrDomain', 'PG Overall', false)
    checkerScenario('isSectionOrDomain', 'Global', false)
  })

  describe('isGlobalSurveyItems (surveyItemType)', function () {
    checkerScenario('isGlobalSurveyItems', 'Global Survey Items', true)
    checkerScenario('isGlobalSurveyItems', 'Global', false)
  })

  describe('isCahpsOrPgQuestion (surveyItemType)', function () {
    checkerScenario('isCahpsOrPgQuestion', 'CAHPS Question', true)
    checkerScenario('isCahpsOrPgQuestion', 'PG Question', true)
    checkerScenario('isCahpsOrPgQuestion', 'Global Survey Items', false)
    checkerScenario('isCahpsOrPgQuestion', 'Global', false)
  })

  describe('getTreeLevel (surveyItemType)', function () {
    checkerScenario('getTreeLevel', 'PG Overall', null)
    checkerScenario('getTreeLevel', 'PG Question', 1)
    checkerScenario('getTreeLevel', 'CAHPS Question', 1)
    checkerScenario('getTreeLevel', 'CAHPS Domain', 0)
    checkerScenario('getTreeLevel', 'Global', 0)
  })

  describe('getReportName (dataItem)', function () {
    scenario('PG Overall', 'Report', 'Report')
    scenario('PG Section', 'Report', 'Report')
    scenario('Global', 'Report', 'Report')
    scenario('Global Survey Items', 'Report', 'Global - Report')

    function scenario (surveyItemType, reportName, expected) {
      describe('when dataItem.surveyItemType is "' + surveyItemType +
      ' and dataItem.reportName is "' + reportName + '"', function () {
        it('should return "' + expected + '"', function () {
          expect(target.getReportName({
            surveyItemType: surveyItemType,
            reportName: reportName
          })).toBe(expected)
        })
      })
    }
  })

  describe('getDataRange (dataItem, isCustomDate, timeFrameLabel)', function () {
    var isCustomDate, dataItem, result, timeFrameLabel

    describe('when isCustomDate is true', function () {
      beforeEach(function () {
        isCustomDate = true
        timeFrameLabel = 'anything'
      })

      describe('and dataItem.resultData has items', function () {
        var firstDataPoint = {}

        beforeEach(function () {
          dataItem = { resultData: [firstDataPoint, {}] }
          result = target.getDataRange(dataItem, isCustomDate, timeFrameLabel)
        })

        it('should return the first data point as current value', function () {
          expect(result.current).toBe(firstDataPoint)
        })

        it('should return empty object as previous value', function () {
          expect(result.previous).toEqual({})
        })
      })

      describe('and dataItem.resultData is empty', function () {
        beforeEach(function () {
          dataItem.resultData = []
          result = target.getDataRange(dataItem, isCustomDate, timeFrameLabel)
        })

        it('should return empty object as current value', function () {
          expect(result.current).toEqual({})
        })

        it('should return empty object as previous value', function () {
          expect(result.current).toEqual({})
        })
      })
    })

    describe('when isCustomDate is false', function () {
      describe('and dataItem.resultData contains items for Jan 2016 and Feb 2016', function () {
        beforeEach(function () {
          isCustomDate = false
          timeFrameLabel = 'Feb 2016'
          dataItem = {
            resultData: [
              { period: 'Jan 2016' },
              { period: 'Feb 2016' }
            ]
          }
        })

        describe('and timeFrameLabel is Feb 2016', function () {
          beforeEach(function () {
            result = target.getDataRange(dataItem, isCustomDate, timeFrameLabel)
          })

          it('should return Feb 2016 resultData as current value', function () {
            expect(result.current).toBe(dataItem.resultData[1])
          })

          it('should return Jan 2016 resultData as previous value', function () {
            expect(result.previous).toBe(dataItem.resultData[0])
          })
        })
      })
    })
  })

  describe('getBenchmarkPeriod (response)', function () {
    scenario(null, null, false, 'N/A')
    scenario('01/01/2016', '01/30/2016', true, '01/01/2016 - 01/30/2016')
    scenario('01/01/2016', '01/30/2016', false, 'N/A')

    function scenario (bmpBegin, bmpEnd, isRank, expected) {
      describe('when benchmarkPeriodBegin is ' + bmpBegin, function () {
        describe('and benchmarkPeriodEnd is ' + bmpEnd, function () {
          it('should return ' + expected, function () {
            metrics.isRank.and.returnValue(isRank)
            expect(target.getBenchmarkPeriod({
              benchmarkPeriodBegin: bmpBegin,
              benchmarkPeriodEnd: bmpEnd
            }, { name: 'MeanRank' })).toBe(expected)
          })
        })
      })
    }
  })

  describe('calculateDataValues (dataRange, metric, isCustomDate)', function () {
    var dataRange, isCustomDate, metric, formattedScore, result

    beforeEach(function () {
      dataRange = { current: {}, previous: {} }
      metric = {}
      formattedScore = {}
      formatNumber.and.returnValue(formattedScore)
    })

    describe('given metric is a score metric', function () {
      beforeEach(function () {
        metrics.isScore.and.returnValue(true)
        formatNumber.and.returnValue(formattedScore)
      })

      describe('and current score is present', function () {
        beforeEach(function () {
          dataRange.current.score = 4
        })

        describe('and is NOT custom date', function () {
          beforeEach(function () {
            isCustomDate = false
          })

          describe('and previous score is present', function () {
            beforeEach(function () {
              dataRange.previous.score = 1
            })
            describe('when function is called', function () {
              beforeEach(function () {
                result = target.calculateDataValues(dataRange, metric, isCustomDate)
              })
              it('getPeerGroupNFromData should be NOT called', function () {
                expect(fieldPeerGroupService.getPeerGroupNFromData).not.toHaveBeenCalled()
              })
              it('peerGroupNlessThanValueCompared should be NOT called', function () {
                expect(fieldPeerGroupService.peerGroupNlessThanValueCompared).not.toHaveBeenCalled()
              })
              it('getPeerGroupNFromData should be NOT called', function () {
                expect(fieldPeerGroupService.getPeerGroupNFromData).not.toHaveBeenCalled()
              })
              it('peerGroupNlessThanValueCompared NOT called', function () {
                expect(fieldPeerGroupService.peerGroupNlessThanValueCompared).not.toHaveBeenCalled()
              })
              it('should return current score formatted to two decimal points', function () {
                expect(formatNumber).toHaveBeenCalledWith(dataRange.current.score, 2)
                expect(result.current).toBe(formattedScore)
              })

              it('should return previous score formatted to two decimal points', function () {
                expect(formatNumber).toHaveBeenCalledWith(dataRange.previous.score, 2)
                expect(result.previous).toBe(formattedScore)
              })
              it('should return delta of current score and previous score', function () {
                expect(result.delta).toBe(dataRange.current.score - dataRange.previous.score)
              })
            })
          })

          describe('and previous score NOT present', function () {
            beforeEach(function () {
              dataRange.previous.score = null
            })

            describe('when function is called', function () {
              beforeEach(function () {
                result = target.calculateDataValues(dataRange, metric, isCustomDate)
              })
              it('should return current score formatted to two decimal points', function () {
                expect(formatNumber).toHaveBeenCalledWith(dataRange.current.score, 2)
                expect(result.current).toBe(formattedScore)
              })

              it('should return previous with N/A', function () {
                expect(formatNumber.calls.count()).toEqual(1)
                expect(result.previous).toBe('N/A')
              })

              it('should return default delta value (0)', function () {
                expect(result.delta).toBe(0)
              })
            })
          })
        })

        describe('and is custom date', function () {
          beforeEach(function () {
            isCustomDate = true
          })

          describe('when function is called', function () {
            beforeEach(function () {
              result = target.calculateDataValues(dataRange, metric, isCustomDate)
            })
            it('should return current score formatted to two decimal points', function () {
              expect(formatNumber).toHaveBeenCalledWith(dataRange.current.score, 2)
              expect(result.current).toBe(formattedScore)
            })

            it('should return previous with N/A', function () {
              expect(formatNumber.calls.count()).toEqual(1)
              expect(result.previous).toBe('N/A')
            })

            it('should return default delta value (0)', function () {
              expect(result.delta).toBe(0)
            })
          })
        })
      })
    })

    describe('given metric is a rank metric', function () {
      beforeEach(function () {
        metrics.isScore.and.returnValue(false)
      })

      describe('and current rank is present', function () {
        beforeEach(function () {
          dataRange.current.rank = 4
        })

        describe('and is NOT custom date', function () {
          beforeEach(function () {
            isCustomDate = false
          })

          describe('and previous rank is present', function () {
            beforeEach(function () {
              dataRange.previous.rank = 1
            })

            describe('when function is called', function () {
              beforeEach(function () {
                result = target.calculateDataValues(dataRange, metric, isCustomDate)
              })
              it('getPeerGroupNFromData should be called with previous value', function () {
                expect(fieldPeerGroupService.getPeerGroupNFromData).toHaveBeenCalledWith(dataRange.previous)
              })
              it('peerGroupNlessThanValueCompared should be called with previous value', function () {
                expect(fieldPeerGroupService.peerGroupNlessThanValueCompared).toHaveBeenCalledWith(dataRange.previous)
              })
              it('getPeerGroupNFromData should be called with current value', function () {
                expect(fieldPeerGroupService.getPeerGroupNFromData).toHaveBeenCalledWith(dataRange.current)
              })
              it('peerGroupNlessThanValueCompared should be called with current value', function () {
                expect(fieldPeerGroupService.peerGroupNlessThanValueCompared).toHaveBeenCalledWith(dataRange.current)
              })
              it('should return current rank', function () {
                expect(result.current).toEqual(dataRange.current.rank.toString())
              })

              it('should return previous rank', function () {
                expect(result.previous).toEqual(dataRange.previous.rank.toString())
              })

              it('should return delta of current and previous rank', function () {
                expect(result.delta).toBe(dataRange.current.rank - dataRange.previous.rank)
              })
              describe('when peergroup has value', function () {
                beforeEach(function () {
                  fieldPeerGroupService.peerGroupNlessThanValueCompared.and.returnValue(true)
                  fieldPeerGroupService.getPeerGroupNFromData.and.returnValue('N<7')
                  result = target.calculateDataValues(dataRange, metric, isCustomDate)
                })
                it('should peerGroupN values should be null', function () {
                  expect(dataRange.current.peerGroupN).toBeNull()
                  expect(dataRange.previous.peerGroupN).toBeNull()
                })
                it('should return current rank with N<7', function () {
                  expect(result.current).toBe('N<7')
                })

                it('should return previous rank with N<7', function () {
                  expect(result.previous).toBe('N<7')
                })
              })
            })
          })

          describe('and previous rank NOT present', function () {
            beforeEach(function () {
              dataRange.previous.rank = null
            })

            describe('when function is called', function () {
              beforeEach(function () {
                result = target.calculateDataValues(dataRange, metric, isCustomDate)
              })

              it('should return current rank', function () {
                expect(result.current).toEqual(dataRange.current.rank.toString())
              })

              it('should return previous rank N/A', function () {
                expect(result.previous).toEqual('N/A')
              })

              it('should return default delta value (0)', function () {
                expect(result.delta).toBe(0)
              })
            })
          })
        })

        describe('and is custom date', function () {
          beforeEach(function () {
            isCustomDate = true
          })

          describe('and previous rank is present', function () {
            beforeEach(function () {
              dataRange.previous.rank = 1
            })

            describe('when function is called', function () {
              beforeEach(function () {
                result = target.calculateDataValues(dataRange, metric, isCustomDate)
              })

              it('should return current rank', function () {
                expect(result.current).toEqual(dataRange.current.rank.toString())
              })

              it('should return previous rank with N/A', function () {
                expect(result.previous).toEqual('N/A')
              })

              it('should return default delta value (0)', function () {
                expect(result.delta).toBe(0)
              })
            })
          })
        })
      })
    })
  })

  describe('calculateEndState (vm)', function () {
    scenario({
      requestTimeout: true
    }, 'REQUEST_TIMEOUT')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: false
    }, 'NO_SITE_PERMISSIONS')

    scenario({
      requestTimeout: false,
      hasSitesOnPermissions: true
    }, 'LOADED')

    function scenario (vm, expectedState) {
      const text = 'given requestTimeout is ' + vm.requestTimeout +
        ', and hasSitesOnPermissions is ' + vm.hasSitesOnPermissions

      describe(text, function () {
        var result

        beforeEach(function () {
          result = target.calculateEndState(vm)
        })

        it('should return state name: ' + expectedState, function () {
          expect(result.state).toBe(states[expectedState])
        })
      })
    }
  })

  function checkerScenario (method, surveyItemType, expected) {
    describe('when surveyItemType is "' + surveyItemType + '"', function () {
      it('should return ' + expected, function () {
        expect(target[method](surveyItemType)).toBe(expected)
      })
    })
  }
})
