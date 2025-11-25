describe('summaryDataTableWidgetHelper', function () {
  var target,
    viewModel,
    mockWidgetData,
    mockSummaryDataTableService,
    mockSiteLabelService

  beforeEach(module('summaryDataTableModule.widget.helper'))
  beforeEach(module(function ($provide) {
    mockSummaryDataTableService = jasmine.createSpyObj('summaryDataTableService', [
      'getLastRealMonthWithYear',
      'getBenchmarkPeriod'
    ])
    mockSiteLabelService = jasmine.createSpyObj('siteLabelService', ['extractSiteLabel'])
    $provide.value('summaryDataTableService', mockSummaryDataTableService)
    $provide.value('siteLabel', mockSiteLabelService)
  }))

  beforeEach(inject(function (summaryDataTableWidgetHelper) {
    target = summaryDataTableWidgetHelper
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
        peerGroups: [{}]
      }
      var mockSiteLabel = 'mockSiteLabel'
      var mockBenchmarkPeriod = 'mockBenchmarkPeriod'
      beforeEach(function () {
        viewModel.requestTimeout = false
        mockSiteLabelService.extractSiteLabel.and.returnValue(mockSiteLabel)
        mockSummaryDataTableService.getBenchmarkPeriod.and.returnValue(mockBenchmarkPeriod)
        mockWidgetData.treeResults = [{resultData: {}}]
        mockWidgetData.widgetDetail = mockWidgetDetail
      })

      describe('when widget uses a custom date range', function () {
        beforeEach(function () {
          mockWidgetDetail.widgetTypeTimeframe.name = 'CustomDateRange'
          mockWidgetDetail.dateFrom = '01/01/2016'
          mockWidgetDetail.dateTo = '01/02/2016'
          target.configureWidgetRendering(viewModel, mockWidgetData)
        })
        it('should set vm.dateFrom with the retrieved value', function () {
          expect(viewModel.dateFrom).toBe(mockWidgetDetail.dateFrom)
        })
        it('should set vm.dateTo with the retrieved value', function () {
          expect(viewModel.dateTo).toBe(mockWidgetDetail.dateTo)
        })
        it('should set vm.isCustomDate to true', function () {
          expect(viewModel.isCustomDate).toBe(true)
        })
      })

      describe('when widget does not use a custom date range', function () {
        var expectedDateRange = 'Out 2016'
        beforeEach(function () {
          mockWidgetDetail.widgetTypeTimeframe.name = 'LastMonth'
          mockWidgetDetail.dateFrom = null
          mockWidgetDetail.dateTo = null
          target.configureWidgetRendering(viewModel, mockWidgetData)
        })

        it('should make previous value column visible', function () {
          expect(viewModel.pgGridOptions.columnDefs[2].visible).toBe(true)
          expect(viewModel.cahpsGridOptions.columnDefs[2].visible).toBe(true)
        })

        it('should make delta column visible', function () {
          expect(viewModel.pgGridOptions.columnDefs[4].visible).toBe(true)
          expect(viewModel.cahpsGridOptions.columnDefs[4].visible).toBe(true)
        })

      })

      describe('always', function () {
        var metricA, metricB
        
        beforeEach(function () {
          metricA = {name: 'Metric A'}
          metricB = {name: 'Metric B'}

          mockWidgetDetail.metrics = [metricA, metricB]
          
          target.configureWidgetRendering(viewModel, mockWidgetData)
        })

        it('should make current value column visible', function () {
          expect(viewModel.pgGridOptions.columnDefs[3].visible).toBe(true)
          expect(viewModel.cahpsGridOptions.columnDefs[3].visible).toBe(true)
        })

        it('should set vm.metric with the retrieved value', function () {
          expect(viewModel.metric).toBe(mockWidgetDetail.metrics[0])
        })

        it('should set vm.serviceName with the retrieved value', function () {
          expect(viewModel.serviceName).toBe(mockWidgetDetail.services[0].serviceName)
        })

        it('should set vm.siteLabel with the extracted value', function () {
          expect(viewModel.siteLabel).toBe(mockSiteLabel)
        })

        it('should set vm.benchmarkPeriod with the retrieved value', function () {
          expect(mockSummaryDataTableService.getBenchmarkPeriod).toHaveBeenCalledWith(mockWidgetData, metricA)
          expect(viewModel.benchmarkPeriod).toBe(mockBenchmarkPeriod)
        })
        it('should set vm.peerGroupInfo and viewModel.peerGroupNdata', function () {
          expect(viewModel.peerGroupInfo).toEqual({})
          expect(viewModel.peerGroupNdata).toEqual({})
        })
      })
    })
  })
})
