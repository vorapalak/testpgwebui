describe('gidWidgetHelper', function () {
  var target,
    viewModel,
    mockWidgetData,
    mockGidService,
    mockSiteLabelService

  beforeEach(module('gidModule.widget.helper'))
  beforeEach(module(function ($provide) {
    mockGidService = jasmine.createSpyObj('gidService', [
      'isCahpsOrPgQuestion',
      'getDateType',
      'getTimeframe',
      'getSurveyItemType'
    ])
    mockSiteLabelService = jasmine.createSpyObj('siteLabelService', ['extractSiteLabel'])
    $provide.value('gidervice', mockGidService)
    $provide.value('siteLabel', mockSiteLabelService)
  }))

  beforeEach(inject(function (gidWidgetHelper) {
    target = gidWidgetHelper
    mockWidgetData = {
      widgetDetail: {}
    }
    viewModel = {
      requestTimeout: null,
      dateFrom: null,
      dateTo: null,
      isCustomDate: null,
      pgGridOptions: {
        columnDefs: [
          { visible: null },
          { visible: null },
          { visible: null },
          { visible: null },
          { visible: null }
        ]
      },
      cahpsGridOptions: {
        columnDefs: [
          { visible: null },
          { visible: null },
          { visible: null },
          { visible: null },
          { visible: null }
        ]
      },
      dateRange: null,
      metric: null,
      serviceName: null,
      siteLabel: null,
      benchmarkPeriod: null
    }
  }))

  describe('configureWidgetRendering()', function () {
    describe('when request did not time out', function () {
      var mockWidgetDetail = {
        metrics: [ {} ],
        services: [ { serviceName: null } ],
        widgetTypeTimeframe: { name: null },
        peerGroups: [{}],
        dateType: {
          id: 42,
          name: 'LastMillenia'
        }
      }
      var mockSiteLabel = 'mockSiteLabel'
      beforeEach(function () {
        viewModel.requestTimeout = false
        mockSiteLabelService.extractSiteLabel.and.returnValue(mockSiteLabel)
        mockGidService.getDateType.and.returnValue(mockWidgetDetail.dateType)
        mockWidgetData.results = [{resultData: {}}]
        mockWidgetData.widgetDetail = mockWidgetDetail
      })

      describe('always', function () {
        var metricA, metricB

        beforeEach(function () {
          metricA = {name: 'Metric A'}
          metricB = {name: 'Metric B'}

          mockWidgetDetail.metrics = [metricA, metricB]

          target.configureWidgetRendering(viewModel, mockWidgetData)
        })

        // it('should make current value column visible', function () {
        //   expect(viewModel.pgGridOptions.columnDefs[3].visible).toBe(true)
        //   expect(viewModel.cahpsGridOptions.columnDefs[3].visible).toBe(true)
        // })

        it('should set vm.metric with the retrieved value', function () {
          expect(viewModel.metric).toBe(mockWidgetDetail.metrics[0])
        })

        it('should set vm.serviceName with the retrieved value', function () {
          expect(viewModel.serviceName).toBe(mockWidgetDetail.services[0].serviceName)
        })

        it('should set vm.siteLabel with the extracted value', function () {
          expect(viewModel.siteLabel).toBe(mockSiteLabel)
        })

        // it('should set vm.benchmarkPeriod with the retrieved value', function () {
        //   expect(mockGidService.getBenchmarkPeriod).toHaveBeenCalledWith(mockWidgetData, metricA)
        //   expect(viewModel.benchmarkPeriod).toBe(mockBenchmarkPeriod)
        // })
        // it('should set vm.peerGroupInfo and viewModel.peerGroupNdata', function () {
        //   expect(viewModel.peerGroupInfo).toEqual({})
        //   expect(viewModel.peerGroupNdata).toEqual({})
        // })
      })
    })
  })
})
