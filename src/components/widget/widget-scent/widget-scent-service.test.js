describe('widgetScentService', function () {
  var target

  beforeEach(module('widgetScentModule.service'))

  beforeEach(inject(function (widgetScentService) {
    target = widgetScentService
  }))

  describe('IsPeerGroupSelected', function () {
    describe('when widgetDetail does not have value', function () {
      it('should return false for null', function () {
        expect(target.isPeerGroupSelected(null)).toBe(false)
      })

      it('should return false for undefined', function () {
        expect(target.isPeerGroupSelected(undefined)).toBe(false)
      })
    })

    describe('when widgetDetail has value', function () {
      var widgetDetail

      beforeEach(function () {
        widgetDetail = {
          peerGroups: null
        }
      })

      it('should return false for peerGroups null', function () {
        expect(target.isPeerGroupSelected(widgetDetail)).toBe(false)
      })

      it('should return true for peerGroups not null', function () {
        widgetDetail.peerGroups = [{}]
        expect(target.isPeerGroupSelected(widgetDetail)).toBe(true)
      })
    })
  })

  describe('isBenchmarkSelected', function () {
    describe('when widgetDetail does not have value', function () {
      it('should return false for null', function () {
        expect(target.isBenchmarkSelected(null)).toBe(false)
      })

      it('should return false for undefined', function () {
        expect(target.isBenchmarkSelected(undefined)).toBe(false)
      })
    })

    describe('when widgetDetail has value', function () {
      var widgetDetail

      beforeEach(function () {
        widgetDetail = {
          benchmarkGroup: null
        }
      })

      it('should return false for benchmarkGroup null', function () {
        expect(target.isBenchmarkSelected(widgetDetail)).toBe(false)
      })

      it('should return true for benchmarkGroup not null', function () {
        widgetDetail.benchmarkGroup = {}
        expect(target.isBenchmarkSelected(widgetDetail)).toBe(true)
      })
    })
  })

  describe('getWidgetTypeDefault', function () {
    describe('when widgetDetail does not have value', function () {
      it('should return empty for null', function () {
        expect(target.getWidgetTypeDefault(null)).toBe('')
      })

      it('should return empty for undefined', function () {
        expect(target.getWidgetTypeDefault(undefined)).toBe('')
      })
    })

    describe('when widgetDetail has value', function () {
      describe('and widgetType does not have value', function () {
        var widgetDetail

        beforeEach(function () {
          widgetDetail = {}
        })

        it('should return empty for widgetType null', function () {
          widgetDetail = {
            widgetType: null
          }
          expect(target.getWidgetTypeDefault(widgetDetail)).toBe('')
        })
        it('should return empty for widgetType undefined', function () {
          expect(target.getWidgetTypeDefault(widgetDetail)).toBe('')
        })
      })

      describe('and widgetType has value', function () {
        var expectedDefaultName = 'widgetType'
        var widgetDetail = {
          widgetType: {
            defaultName: expectedDefaultName
          }
        }

        it('should return widgetType default name', function () {
          expect(target.getWidgetTypeDefault(widgetDetail)).toBe(expectedDefaultName)
        })
      })
    })
  })

  describe('isBenchmarkAvailable', function () {
    describe('when widgetDetail does not have value', function () {
      it('should return false for null', function () {
        expect(target.isBenchmarkAvailable(null)).toBe(false)
      })

      it('should return false for undefined', function () {
        expect(target.isBenchmarkAvailable(undefined)).toBe(false)
      })
    })

    describe('when widgetDetail has value', function () {
      describe('and widgetType does not have value', function () {
        var widgetDetail

        beforeEach(function () {
          widgetDetail = {}
        })

        it('should return false for widgetType null', function () {
          widgetDetail = {
            widgetType: null
          }
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(false)
        })
        it('should return false for widgetType undefined', function () {
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(false)
        })
      })

      describe('and widgetType has value', function () {
        var widgetDetail

        beforeEach(function () {
          widgetDetail = {
            widgetType: {
              id: null
            }
          }
        })

        it('should return false for widgetTypeId null', function () {
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(false)
        })

        it('should return false for widgetTypeId invalid', function () {
          widgetDetail.widgetType.id = 0
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(false)
        })

        it('should return false for SurveyItemTrend widgetTypeId', function () {
          widgetDetail.widgetType.id = 1
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(false)
        })

        it('should return true for ScorecardTileWidget widgetTypeId ', function () {
          widgetDetail.widgetType.id = 2
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(true)
        })

        it('should return true for BreakoutComparisonWidget widgetTypeId ', function () {
          widgetDetail.widgetType.id = 3
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(true)
        })

        it('should return true for SurveyItemComparisonWidget widgetTypeId ', function () {
          widgetDetail.widgetType.id = 4
          expect(target.isBenchmarkAvailable(widgetDetail)).toBe(true)
        })
      })
    })
  })
})
