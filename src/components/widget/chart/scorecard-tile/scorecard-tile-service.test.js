describe('scorecardTileService', function () {
  var target, $filter, formatNumber, fieldPeerGroupService,
    peergroup, widgetState

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  beforeEach(module('chart.scorecardTile.service', function ($provide) {
    formatNumber = spy()
    fieldPeerGroupService = spyObj('fieldPeerGroupService', ['getPeerGroupNOrEmptyMessage'])
    peergroup = spyObj('peergroup', ['hasNLessThanMinimumN'])

    $filter = spy().and.callFake(function (name) {
      switch (name) {
        case 'formatNumber': return formatNumber
      }
    })

    $provide.value('$filter', $filter)
    $provide.value('fieldPeerGroupService', fieldPeerGroupService)
    $provide.value('peergroup', peergroup)
  }))

  beforeEach(inject(function (scorecardTileService, _widgetState_) {
    target = scorecardTileService
    widgetState = _widgetState_
  }))

  describe('setScore (vm, curMonth, prevMonth)', function () {
    var vm, curMonth, prevMonth

    beforeEach(function () {
      vm = {}
    })

    describe('given curMonth has fusionServiceName', function () {
      var formattedCurScore = 1000

      beforeEach(function () {
        curMonth = {
          fusionServiceName: {},
          score: {},
          numberOfSurveys: {}
        }
      })

      describe('and prevMonth has score', function () {
        var formattedPrevScore = 700
        var formattedScoreDelta = 300

        beforeEach(function () {
          prevMonth = {
            score: {}
          }

          formatNumber.and.returnValues(
            formattedCurScore,
            formattedPrevScore,
            formattedScoreDelta
          )
        })

        describe('when function is executed', function () {
          beforeEach(function () {
            target.setScore(vm, curMonth, prevMonth)
          })

          it('should set currentScore rounded to the 2nd decimal place', function () {
            expect(formatNumber).toHaveBeenCalledWith(curMonth.score, 2)
            expect(vm.currentScore).toBe(formattedCurScore)
          })

          it('should set previousScore rounded to the 2nd decimal place', function () {
            expect(formatNumber).toHaveBeenCalledWith(prevMonth.score, 2)
            expect(vm.previousScore).toBe(formattedPrevScore)
          })

          it('should set scoreDelta rounded to the 2nd decimal place', function () {
            expect(formatNumber).toHaveBeenCalledWith(formattedCurScore - formattedPrevScore, 2)
            expect(vm.scoreDelta).toBe(formattedScoreDelta)
          })
        })
      })

      describe('and prevMonth does NOT have score', function () {
        beforeEach(function () {
          prevMonth = {
            score: null
          }

          formatNumber.and.returnValues(
            formattedCurScore
          )
        })

        describe('when function is executed', function () {
          beforeEach(function () {
            target.setScore(vm, curMonth, prevMonth)
          })

          it('should NOT set previousScore', function () {
            expect(vm.previousScore).toBe(undefined)
          })

          it('should NOT set scoreDelta', function () {
            expect(vm.scoreDelta).toBe(undefined)
          })
        })
      })
    })

    describe('given curMonth does NOT have fusionServiceName', function () {
      beforeEach(function () {
        curMonth = {
          fusionServiceName: null,
          score: {},
          numberOfSurveys: {}
        }

        prevMonth = {
          score: {}
        }

        formatNumber.and.returnValue({})
      })

      describe('when function is executed', function () {
        beforeEach(function () {
          target.setScore(vm, curMonth, prevMonth)
        })

        it('should NOT set currentScore', function () {
          expect(vm.currentScore).toBe(undefined)
        })

        it('should NOT set scoreDelta', function () {
          expect(vm.scoreDelta).toBe(undefined)
        })
      })
    })
  })

  describe('setRank (vm, curMonth, prevMonth)', function () {
    var vm, curMonth, prevMonth

    beforeEach(function () {
      vm = {}
    })

    describe('given curMonth has fusionServiceName', function () {
      beforeEach(function () {
        curMonth = {
          fusionServiceName: {},
          rank: 1000,
          numberOfSurveys: {}
        }
      })

      describe('and prevMonth has rank', function () {
        beforeEach(function () {
          prevMonth = {
            rank: 300
          }
        })

        describe('when function is executed', function () {
          beforeEach(function () {
            target.setRank(vm, curMonth, prevMonth)
          })

          it('should set currentRank', function () {
            expect(vm.currentRank).toBe(curMonth.rank)
          })

          it('should set previousRank', function () {
            expect(vm.previousRank).toBe(prevMonth.rank)
          })

          it('should set rankDelta', function () {
            expect(vm.rankDelta).toBe(curMonth.rank - prevMonth.rank)
          })
        })
      })

      describe('and prevMonth does NOT have rank', function () {
        beforeEach(function () {
          prevMonth = {
            rank: null
          }
        })

        describe('when function is executed', function () {
          beforeEach(function () {
            target.setRank(vm, curMonth, prevMonth)
          })

          it('should NOT set previousRank', function () {
            expect(vm.previousRank).toBe(undefined)
          })

          it('should NOT set rankDelta', function () {
            expect(vm.rankDelta).toBe(undefined)
          })
        })
      })
    })

    describe('given curMonth does NOT have fusionServiceName', function () {
      beforeEach(function () {
        curMonth = {
          fusionServiceName: null,
          rank: {},
          numberOfSurveys: {}
        }

        prevMonth = {
          rank: {}
        }
      })

      describe('when function is executed', function () {
        beforeEach(function () {
          target.setRank(vm, curMonth, prevMonth)
        })

        it('should set currentRank to zero', function () {
          expect(vm.currentRank).toBe(0)
        })

        it('should NOT set rankDelta', function () {
          expect(vm.rankDelta).toBe(undefined)
        })
      })
    })
  })

  describe('calculateEndState (vm)', function () {
    var vm

    beforeEach(function () {
      vm = {
        requestTimeout: false,
        surveyDataAvailable: true,
        resultData: {}
      }
    })

    describe('given requestTimeout is true', function () {
      beforeEach(function () {
        vm.requestTimeout = true
      })

      it('widgetState should be REQUEST_TIMEOUT', function () {
        var result = target.calculateEndState(vm)
        expect(result.state).toBe(widgetState.REQUEST_TIMEOUT)
      })
    })

    describe('given it does NOT have site permission', function () {
      beforeEach(function () {
        vm.requestTimeout = false
        vm.hasSitesOnPermissions = false
      })

      it('widgetState should be REQUEST_TIMEOUT', function () {
        var result = target.calculateEndState(vm)
        expect(result.state).toBe(widgetState.NO_SITE_PERMISSIONS)
      })
    })

    describe('given survey data is not available', function () {
      beforeEach(function () {
        vm.requestTimeout = false
        vm.hasSitesOnPermissions = true
        vm.surveyDataAvailable = false
        vm.resultData = {
          peerGroupMinimumN: {}
        }
      })

      describe('given it has N less than minimum N', function () {
        beforeEach(function () {
          peergroup.hasNLessThanMinimumN.and.returnValue(true)
        })

        it('widgetState should be PEERGROUP_N_LESS_THAN_MINIMUM', function () {
          var result = target.calculateEndState(vm)
          expect(result.state).toBe(widgetState.PEERGROUP_N_LESS_THAN_MINIMUM)
          expect(result.data).toBe(vm.resultData.peerGroupMinimumN)
        })
      })

      describe('given it has N greater than minimum N', function () {
        beforeEach(function () {
          peergroup.hasNLessThanMinimumN.and.returnValue(false)
        })

        it('widgetState should be NO_DATA_AVAILABLE', function () {
          var result = target.calculateEndState(vm)
          expect(result.state).toBe(widgetState.NO_DATA_AVAILABLE)
        })
      })
    })

    describe('given it has data available', function () {
      beforeEach(function () {
        vm.hasSitesOnPermissions = true
      })
      it('widgetState should be LOADED', function () {
        var result = target.calculateEndState(vm)
        expect(result.state).toBe(widgetState.LOADED)
      })
    })
  })
})
