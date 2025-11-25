describe('widgetScentController', function () {
  var target, mockMetrics, mockFieldPeerGroupService, mockWidgetScentService
  var controller, mockWidgetDetail

  function getController (widgetDetail) {
    return controller('widgetScentController', {
      fieldPeerGroupService: mockFieldPeerGroupService,
      metrics: mockMetrics,
      widgetScentService: mockWidgetScentService
    }, {
      widgetDetail: widgetDetail
    })
  }

  beforeEach(module('widgetScentModule.controller'))

  beforeEach(inject(function ($controller) {
    mockMetrics = jasmine.createSpyObj('metrics', ['isRank'])

    mockFieldPeerGroupService = jasmine.createSpyObj('fieldPeerGroupService', [
      'getPeerGroupName', 'getPeerGroupNFromData'
    ])

    mockWidgetScentService = jasmine.createSpyObj('widgetScentService', [
      'isPeerGroupSelected',
      'isBenchmarkSelected',
      'isBenchmarkAvailable',
      'getWidgetTypeDefault'
    ])

    controller = $controller
    mockWidgetDetail = {
      metrics: [{}],
      peerGroups: [{}],
      benchmarkGroup: {
        benchmarkBy: ''
      }
    }
  }))

  describe('Verify the value in the view model', function () {
    describe('when the property has static value', function () {
      beforeEach(function () {
        target = getController(mockWidgetDetail)
      })

      it('isPeerGroupNSelected should be false', function () {
        expect(target.isPeerGroupNSelected).toBe(false)
      })

      it('isCalibrated should be false', function () {
        expect(target.isCalibrated).toBe(false)
      })

      it('isCmsView should be true', function () {
        expect(target.isCmsView).toBe(true)
      })
    })

    describe('when the property has non-static value', function () {
      var isPeerGroupSelected = true
      var isBenchmarkSelected = true
      var defaultName = 'widgetType'

      beforeEach(function () {
        mockWidgetScentService.isPeerGroupSelected.and.returnValue(isPeerGroupSelected)
        mockWidgetScentService.isBenchmarkSelected.and.returnValue(isBenchmarkSelected)
        mockWidgetScentService.getWidgetTypeDefault.and.returnValue(defaultName)
        target = getController(mockWidgetDetail)
      })

      it('isPeerGroupSelected should be the return from service.isPeerGroupSelected', function () {
        expect(mockWidgetScentService.isPeerGroupSelected).toHaveBeenCalledWith(target.widgetDetail)
        expect(target.isPeerGroupSelected).toBe(isPeerGroupSelected)
      })

      it('isBenchmarkSelected should be the return from service.isBenchmarkSelected', function () {
        expect(mockWidgetScentService.isBenchmarkSelected).toHaveBeenCalledWith(target.widgetDetail)
        expect(target.isBenchmarkSelected).toBe(isBenchmarkSelected)
      })

      it('widgetType should be the return from service.getWidgetTypeDefault', function () {
        expect(mockWidgetScentService.getWidgetTypeDefault).toHaveBeenCalledWith(target.widgetDetail)
        expect(target.widgetType).toBe(defaultName)
      })
    })

    describe('when the property has multiple depencies', function () {
      describe('benchmark is available and metric is rank', function () {
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkAvailable.and.returnValue(true)
          mockMetrics.isRank.and.returnValue(true)
          target = getController(mockWidgetDetail)
        })

        it('isBenchmarkPeriodAvailable should be true', function () {
          expect(target.isBenchmarkPeriodAvailable).toBe(true)
        })
      })

      describe('benchmark is available and metric is not rank', function () {
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkAvailable.and.returnValue(true)
          mockMetrics.isRank.and.returnValue(false)
          target = getController(mockWidgetDetail)
        })

        it('isBenchmarkPeriodAvailable should be false', function () {
          expect(target.isBenchmarkPeriodAvailable).toBe(false)
        })
      })

      describe('benchmark is not available and metric is rank', function () {
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkAvailable.and.returnValue(false)
          mockMetrics.isRank.and.returnValue(true)
          target = getController(mockWidgetDetail)
        })

        it('isBenchmarkPeriodAvailable should be false', function () {
          expect(target.isBenchmarkPeriodAvailable).toBe(false)
        })
      })

      describe('benchmark is not available and metric is not rank', function () {
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkAvailable.and.returnValue(false)
          mockMetrics.isRank.and.returnValue(false)
          target = getController(mockWidgetDetail)
        })

        it('isBenchmarkPeriodAvailable should be true', function () {
          expect(target.isBenchmarkPeriodAvailable).toBe(false)
        })
      })
    })

    describe('when the property is dynamic', function () {
      describe('isPeerGroupSelected is true', function () {
        var peerGroupName = 'name'
        beforeEach(function () {
          mockWidgetScentService.isPeerGroupSelected.and.returnValue(true)
          mockFieldPeerGroupService.getPeerGroupName.and.returnValue(peerGroupName)
          target = getController(mockWidgetDetail)
        })

        it('pgSelected should be the return from getPeerGroupName', function () {
          expect(mockFieldPeerGroupService.getPeerGroupName).toHaveBeenCalledWith(target.widgetDetail.peerGroups[0], true)
          expect(target.pgSelected).toBe(peerGroupName)
        })
      })

      describe('isPeerGroupSelected is false', function () {
        beforeEach(function () {
          mockWidgetScentService.isPeerGroupSelected.and.returnValue(false)
          target = getController(mockWidgetDetail)
        })

        it('pgSelected should be undefined', function () {
          expect(mockFieldPeerGroupService.getPeerGroupName).not.toHaveBeenCalledWith(target.widgetDetail.peerGroups[0], true)
          expect(target.pgSelected).toBe(undefined)
        })
      })

      describe('isBenchmarkSelected is true', function () {
        var benchmarkBy = 'benchmark'
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkSelected.and.returnValue(true)
          mockWidgetDetail.benchmarkGroup.benchmarkBy = benchmarkBy
          target = getController(mockWidgetDetail)
        })

        it('bgSelected should be benchmarkBy in benchmarkGroup', function () {
          expect(target.bgSelected).toBe(benchmarkBy)
        })
      })

      describe('isBenchmarkSelected is false', function () {
        beforeEach(function () {
          mockWidgetScentService.isBenchmarkSelected.and.returnValue(false)
          target = getController(mockWidgetDetail)
        })

        it('bgSelected should be undefined', function () {
          expect(target.bgSelected).toBe(undefined)
        })
      })
    })
  })

  describe('Verify the return from getPeerGroupN', function () {
    describe('when metric is rank', function () {
      var peerGroupNFromData = {}
      var resultData = {}
      var peerGroupN

      beforeEach(function () {
        mockMetrics.isRank.and.returnValue(true)
        mockFieldPeerGroupService.getPeerGroupNFromData.and.returnValue(peerGroupNFromData)
        target = getController(mockWidgetDetail)
        peerGroupN = target.getPeerGroupN(resultData)
      })

      it('should return peerGroupNFromData', function () {
        expect(mockFieldPeerGroupService.getPeerGroupNFromData).toHaveBeenCalledWith(resultData)
        expect(peerGroupN).toBe(peerGroupNFromData)
      })
    })

    describe('when metric is not rank', function () {
      var resultData = {}

      beforeEach(function () {
        mockMetrics.isRank.and.returnValue(false)
        target = getController(mockWidgetDetail)
      })

      it('should return empty', function () {
        expect(mockFieldPeerGroupService.getPeerGroupNFromData).not.toHaveBeenCalled()
        expect(target.getPeerGroupN(resultData)).toBe('')
      })
    })
  })
})
