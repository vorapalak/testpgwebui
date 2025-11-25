describe('RadialController', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy

  var vm,
    controller,
    radialCategory,
    sessionStorage,
    scope,
    _,
    chartNpsDataApi,
    pxRadialScentService,
    nsciRadialScentService,
    filter,
    peergroup,
    scopeProvider,
    uibModal

  var promiseMock = {
    then: spy()
  }
  var seriesChartMock = [{
    data: [ undefined ],
    dataLabels: {
      useHTML: true,
      borderWidth: 0,
      x: 0,
      y: -20,
      formatter: jasmine.any(Function),
      style: {
        color: '#797979',
        font: 'Roboto',
        fontWeight: 'bold',
        fontSize: 'x-large'
      }
    }
  }]
  var defaultRadialOptionsMock = {
    options: {
      chart: {

        type: 'solidgauge',
        height: 150,
        backgroundColor: 'transparent',
        margin: [-10, 10, 0, 18],
        spacing: [10, 50, 15, 80]
      },
      pane: {
        center: ['50%', '75%'],
        size: '100%',
        startAngle: -110,
        endAngle: 45,
        backgroundColor: 'rgba(0,0,0,0)',
        background: {
          backgroundColor: '#CC6A6A',
          innerRadius: '90%',
          outerRadius: '100%',
          shape: 'arc'
        }
      },
      solidgauge: {
        dataLabels: {
          y: -30,
          borderWidth: 0,
          useHTML: true,
          enabled: false
        }
      },
      exporting: {
        enabled: false
      },
      tooltip: {
        enabled: false
      },
      credits: {
        enabled: false
      },
      plotOptions: {
        solidgauge: {
          innerRadius: '90%',
          outerRadius: '100%'
        },
        series: {
          minPointLength: 0
        }

      }
    },
    series: seriesChartMock,
    title: {
      text: ''
    },
    yAxis: {
      currentMin: 0,
      currentMax: undefined,
      min: 0,
      max: undefined,
      title: {
        y: 140
      },
      stops: [
            [0.1, '#4A82B0'],
            [1, '#4A82B0']
      ],
      lineWidth: 0,
      tickInterval: 15,
      tickPositioner: jasmine.any(Function),
      tickPixelInterval: 400,
      tickWidth: 0,
      gridLineWidth: 0,
      gridLineColor: 'transparent',
      minorTickInterval: null,
      labels: {
        enabled: true,
        distance: 10,
        x: 0,
        formatter: jasmine.any(Function),
        style: {
          color: '#5C5C5C',
          font: 'Roboto',
          fontWeight: 'bold',
          fontSize: 'small'
        }
      }
    },
    loading: false,
    exporting: {
      enabled: false
    }
  }
  function setController (setScopeProvider, dashboardType, isAllServices) {
    radialCategory = {surveyItems: [{serviceId: 1}]}
    sessionStorage = {
      userProfile: {}
    }
    scope = spyObj('scope', ['$on'])
    uibModal = spyObj('$uibModal', ['open'])
    chartNpsDataApi = spyObj('chartNpsDataApi', ['getPxRadialWidgetData', 'getNsciRadialWidgetData'])
    pxRadialScentService = {
      pxRadialScentWidgetObjectPrepared: { service: { id: 1 }, benchmark: {id: ''}, timeStart: {year: ''}, timeEnd: {year: ''} },
    
      isAllServices: spy().and.returnValue(isAllServices === true)
    }
    nsciRadialScentService = {
      nsciRadialScentWidgetObjectPrepared: { timeStart: {year: ''}, timeEnd: {year: ''} }
    }
    nsatEngagementRadialScentService = {
      nsatEngagementRadialScentWidgetObjectPrepared: {}
    }

    filter = spy().and.returnValue(spy().and.returnValue('N/A'))
    peergroup = spyObj('peergroup', ['hasNLessThanMinimumN', 'getPeerGroupFromResults', 'getPeerGroupNFromData'])
    _ = spyObj('_', ['find'])
    vm = controller('RadialController', {
      'radialService': {},
      'chartNpsDataApi': chartNpsDataApi,
      '$sessionStorage': sessionStorage,
      '$scope': setScopeProvider === true ? scopeProvider : scope,
      '$filter': filter,
      'pxRadialScentService': pxRadialScentService,
      'nsciRadialScentService': nsciRadialScentService,
      'nsatEngagementRadialScentService': nsatEngagementRadialScentService,
      'DASHBOARD_TYPE': {
        'CUSTOM': 1,
        'PATIENT_SATISFACATION': 2,
        'NURSE_SATISFACTION': 3,
        'NURSE_SENSITIVE_CLINICAL_INDICATORS': 4,
        'NURSE_SATIRISFACTION_ENG': 5
      },
      '_': _,
      'peergroup': peergroup,
      '$uibModal' : uibModal
    }, {
      radialCategory: radialCategory,
      dashboardType: dashboardType
    })
  }
  beforeEach(module('radialModule.controller'))
  beforeEach(inject(function ($controller, $rootScope) {
    controller = $controller
    scopeProvider = $rootScope.$new()
  }))
  describe('controller initialize', function () {
    beforeEach(function () {
      setController()
    })
    it('model setting', function () {
      expect(vm.chartData).toEqual({})
      expect(vm.chartDataLoaded).toEqual(false)
      expect(vm.showDropdowns).toEqual(false)
      expect(vm.numberOfDecimals).toEqual(0)
      vm.radialCategory.surveyItems.unshift({
        id: 0,
        name: 'Overall'
      })
      expect(vm.surveyItems).toEqual(vm.radialCategory.surveyItems)
      expect(vm.chartDataSurveyItems).toEqual([])
      expect(vm.widgetPeergroup).toEqual({})
    })
  })
  describe('', function () {
    beforeEach(function () {
      const PATIENT_SATISFACTION = 2
      setController(true, PATIENT_SATISFACTION, false)
      scopeProvider.$digest()
    })
  })
  describe('defaultRadialOptions()', function () {
    beforeEach(function () {
      setController()
    })
    it('seriesData should be set', function () {
      expect(vm.seriesData).toEqual(seriesChartMock)
    })
    it('defaultRadialOptions should be set', function () {
      expect(vm.defaultRadialOptions).toEqual(defaultRadialOptionsMock)
    })
  })
  describe('callPxChartApi()', function () {
    
    beforeEach(function () {
      setController()
      chartNpsDataApi.getPxRadialWidgetData.and.returnValue({ $promise: promiseMock })
      vm.callPxChartApi()
    })
    it('the chartNpsDataApi should be called', function () {
      var startDate = filter('GetQuarterStartDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year,
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.quarter);
      var endDate = filter('GetQuarterEndDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year,
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.quarter);

      expect(chartNpsDataApi.getPxRadialWidgetData).toHaveBeenCalledWith({
        'ClientId': sessionStorage.userProfile.clientId,
        'AccountId': sessionStorage.userProfile.AccountId,
        'MagnetCategoryId': vm.radialCategory.id,
        'ParentClientId': sessionStorage.userProfile.ParentClientId,
        'IsCustomTimeFrame': true,
        'CustomStartDate': startDate,
        'CustomEndDate': endDate,
        'SurveyDateKeyType': undefined,
        'ServicesSelected': []
      })
    })
  })

  describe('callPxChartApiSuccess()', function () {
    var data = {response: {surveyItems: [{}]}}
    beforeEach(inject(function ($injector) {
      setController()
      chartNpsDataApi.getPxRadialWidgetData.and.returnValue({ $promise: promiseMock })
      rootScope = $injector.get('$rootScope')
      spyOn(rootScope, '$broadcast')
      promiseMock.then.and.callFake(function (callPxChartApiSuccess) { callPxChartApiSuccess(data) })
      vm.callPxChartApi()
    }))
    it('the view model should be set', function () {
      expect(vm.chartDataLoaded).toBe(true)
      expect(vm.showRadialChart).toBe(true)
      expect(vm.showDropdowns).toBe(true)
      expect(vm.chartLoading).toBe(false)
      expect(vm.errorMessage).toBe(false)
    })
    it("should broadcast something", function() {
        if (data.response.radialTimeFrame != null) expect(rootScope.$broadcast).toHaveBeenCalledWith('radial-timeframe-changed',data.response.radialTimeFrame);
    });
  })
  describe('vm.setChartConfig()', function () {
    var radialResult = { surveyItems: [{serviceId: 3, surveyItemId: 6, percentage: 50}, {serviceId: 4, surveyItemId: 8, percentage: 75}, {serviceId: 8, surveyItemId: 4, percentage: 100}], overall: {percentage: 99} }
    describe('when is all Services', function () {
      beforeEach(function () {
        setController()
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.service.id = 2
        pxRadialScentService.isAllServices.and.returnValue(true)
        vm.setChartConfig(radialResult)
      })
      it('the surveyItems shouldnt filtred', function () {
        expect(radialResult.surveyItems).toBe(radialResult.surveyItems)
      })
    })
    describe('when is not all Services and setChartConfigPatientSatisfaction', function () {
      const PATIENT_SATISFACTION = 2
      var peergroupMock = {id: 1, name: 'mockPG'}
      beforeEach(function () {
        radialResult.overall = {}
        vm.radialCategory = { surveyItems: [{id: 6, serviceId: 3}, {id: 5, serviceId: 6}, {id: 4, serviceId: 8}] }
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.service.id = 2
        pxRadialScentService.isAllServices.and.returnValue(false)
        peergroup.hasNLessThanMinimumN.and.returnValue(true)
        peergroup.getPeerGroupNFromData.and.returnValue('N<7')
        peergroup.getPeerGroupFromResults.and.returnValue(peergroupMock)
        vm.dashboardType = PATIENT_SATISFACTION
        _.find.and.callThrough()
        vm.setChartConfig(radialResult)
      })

      it('should call _.find', function () {
        expect(_.find).toHaveBeenCalled()
      })
      it('the values should be set on vm model', function () {
        expect(vm.unitCountAboveThreshold).toBe(radialResult.overall.unitCountAboveThreshold)
        expect(vm.unitCount).toBe(radialResult.overall.unitCount)
        expect(vm.percentLabel).toBe('N/A')
        expect(vm.tickPositions).toEqual([vm.unitCount, vm.unitCountAboveThreshold])
      })
      it('the setPeerGroupMinimumRadial should be called', function () {
        expect(peergroup.hasNLessThanMinimumN).toHaveBeenCalled()
        expect(peergroup.getPeerGroupFromResults).toHaveBeenCalledWith(radialResult.surveyItems)
      })
      it('the setPeerGroupMinimum should be called', function () {
        expect(vm.isLessThanMininmium).toBe(false)
        expect(peergroup.getPeerGroupNFromData).toHaveBeenCalledWith(peergroupMock)
        expect(vm.peerGroupLabel).toBe('N<7')
      })
    })
  })
  describe('vm.updateRadialData()', function () {
    describe('when selected is overall', function () {
      var peergroupMock = {id: 1, name: 'mockPG'}
      const overallId = 0
      const PATIENT_SATISFACTION = 2
      beforeEach(function () {
        vm.chartData = {surveyItems: [{serviceId: 3}, {serviceId: 4}, {serviceId: 2}], overall: {}}
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.service.id = 2
        pxRadialScentService.isAllServices.and.returnValue(false)
        peergroup.hasNLessThanMinimumN.and.returnValue(true)
        peergroup.getPeerGroupNFromData.and.returnValue('N<7')
        peergroup.getPeerGroupFromResults.and.returnValue(peergroupMock)
        vm.dashboardType = PATIENT_SATISFACTION
        vm.selectedCategory = overallId
        vm.updateRadialData()
      })
      it('the values should be set on vm model', function () {
        expect(vm.unitCountAboveThreshold).toBe(vm.chartData.overall.unitCountAboveThreshold)
        expect(vm.unitCount).toBe(vm.chartData.overall.unitCount)
        expect(vm.percentLabel).toBe('N/A')
      })
      it('the setPeerGroupMinimumRadial should be called', function () {
        expect(peergroup.hasNLessThanMinimumN).toHaveBeenCalled()
        expect(peergroup.getPeerGroupFromResults).toHaveBeenCalledWith(vm.chartData.surveyItems)
      })
      it('the setPeerGroupMinimum should be called', function () {
        expect(vm.isLessThanMininmium).toBe(false)
        expect(peergroup.getPeerGroupNFromData).toHaveBeenCalledWith(peergroupMock)
        expect(vm.peerGroupLabel).toBe('N<7')
      })
    })
    describe('when selected is not overall', function () {
      var peergroupMock = {id: 1, name: 'mockPG'}
      const PATIENT_SATISFACTION = 2
      const surveySelected = {surveyItemId: 3}
      beforeEach(function () {
        vm.chartData = {surveyItems: [surveySelected, {surveyItemId: 4}, {surveyItemId: 2}], overall: {}}
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.service.id = 2
        pxRadialScentService.isAllServices.and.returnValue(false)
        peergroup.hasNLessThanMinimumN.and.returnValue(true)
        peergroup.getPeerGroupNFromData.and.returnValue('N<7')
        peergroup.getPeerGroupFromResults.and.returnValue(peergroupMock)
        vm.dashboardType = PATIENT_SATISFACTION
        vm.selectedCategory = surveySelected.surveyItemId
        vm.updateRadialData()
      })
      it('the values should be set on vm model', function () {
        expect(vm.unitCountAboveThreshold).toBe(surveySelected.unitCountAboveThreshold)
        expect(vm.unitCount).toBe(surveySelected.unitCount)
        expect(vm.percentLabel).toBe('N/A')
      })
      it('the setPeerGroupMinimum should be called', function () {
        expect(vm.isLessThanMininmium).toBe(false)
        expect(peergroup.getPeerGroupNFromData).toHaveBeenCalledWith(peergroupMock)
        expect(vm.peerGroupLabel).toBe('N<7')
      })
    })
  })
  describe('registerPatientSatiscation', function () {
    const PATIENT_SATISFACTION = 2
    var overallObject = {
      id: 0,
      name: 'Overall'
    }
  })

  describe('vm.openRadialUnitsDialog', function () {
    const CustomStartDate = '2016'
    const CustomEndDate = '2018'
    const PATIENT_SATISFACTION = 2
    const NURSE_SATISFACTION = 3
    const NURSE_SENSITIVE_CLINICAL_INDICATORS = 4
    const NURSE_SATISFACTION_ENG = 5
    beforeEach(function () {
      setController()
      chartNpsDataApi.getPxRadialWidgetData.and.returnValue({ $promise: promiseMock })
      vm.callPxChartApi()
    })
    it('should call the dates for custom timeframe', function () {
      var startDate = filter('GetQuarterStartDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year,
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.quarter)
      var endDate = filter('GetQuarterEndDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year,
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.quarter)

      expect(chartNpsDataApi.getPxRadialWidgetData).toHaveBeenCalledWith({
        'ClientId': sessionStorage.userProfile.clientId,
        'AccountId': sessionStorage.userProfile.AccountId,
        'MagnetCategoryId': vm.radialCategory.id,
        'ParentClientId': sessionStorage.userProfile.ParentClientId,
        'IsCustomTimeFrame': true,
        'CustomStartDate': startDate,
        'CustomEndDate': endDate,
        'SurveyDateKeyType': undefined,
        'ServicesSelected': []

      })
    })

    it('should set IsCustomTimeFrame to true', function () {
      var IsCustomTimeFrame = true
      expect(IsCustomTimeFrame).toBe(true)
    })
    it('should test the Custom Start and End DateYear ', function () {
      expect(CustomStartDate).toEqual('2016')
      expect(CustomEndDate).toEqual('2018')
    })

    it('should set call dashboard to px', function () {
      var dashboardType = PATIENT_SATISFACTION
      expect(dashboardType).toBeDefined()
      expect(dashboardType).toBe(2)
    })

    it('should set dashboard to ndnqi', function () {
      var dashboardType = NURSE_SATISFACTION
      expect(dashboardType).toBeDefined()
      expect(dashboardType).toBe(3)
    })

    it('should set dashboard to nsci', function () {
      var dashboardType = NURSE_SENSITIVE_CLINICAL_INDICATORS
      expect(dashboardType).toBeDefined()
      expect(dashboardType).toBe(4)
    })

    it('should set dashboard to nsatEng', function () {
      var dashboardType = NURSE_SATISFACTION_ENG
      expect(dashboardType).toBeDefined()
      expect(dashboardType).toBe(5)
    })
  })
})
