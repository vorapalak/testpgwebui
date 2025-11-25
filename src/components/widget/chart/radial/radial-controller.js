'use strict'

angular.module('radialModule.controller', [
  'radialModule.service',
  'chartNpsDataApiModule',
  'pxRadialScentModule.service',
  'nsciRadialScentModule.service',
  'nsatEngagementRadialScentModule',
  'nurseSatisfactionRadialScentModule',
  'utilityModule.constants',
  'utilityModule.arrays',
  'utilityModule.peergroup',
  'multi-service-window.service.module',
]).controller('RadialController', [
  'radialService',
  'chartNpsDataApi',
  '$sessionStorage',
  '$scope',
  '$filter',
  'pxRadialScentService',
  'nsciRadialScentService',
  'nsatEngagementRadialScentService',
  'nurseSatisfactionRadialScentService',
  'DASHBOARD_TYPE',
  '_',
  'peergroup',
  '$rootScope',
  '$uibModal',
  'multiservicewindowservice',
  function (radialService, chartNpsDataApi, $sessionStorage, $scope, $filter, pxRadialScentService, nsciRadialScentService, nsatEngagementRadialScentService, nurseSatisfactionRadialScentService,
    DASHBOARD_TYPE, _, peergroup, $rootScope, $uibModal, multiservicewindowservice) {
    var vm = this

    vm.chartData = {}
    vm.seriesData = []
    vm.chartDataLoaded = false
    vm.showDropdowns = false
    vm.radialCategoryName = vm.radialCategory.name
    vm.numberOfDecimals = 0
    vm.surveyItems = []
    vm.chartDataSurveyItems = []
    vm.widgetPeergroup = {}
    var overallObject = {
      id: 0,
      name: 'Overall'
    }

    if (vm.radialCategory.surveyItems !== null && vm.radialCategory.surveyItems !== undefined) {
      vm.surveyItems = JSON.parse(JSON.stringify(vm.radialCategory.surveyItems))
      vm.surveyItems.unshift(overallObject)
    }

    var clientId = $sessionStorage.userProfile.clientId
    var accountId = $sessionStorage.userProfile.accountId
    var parentClientId = $sessionStorage.userProfile.parentClientId
    var userId = $sessionStorage.userProfile.userId
    var nsatRadialConfiguration
    var nsciRadialConfiguration
    var nsatEngRadialConfiguration
    var radialPromise
    var cancellingPromise = false

    defaultRadialOptions()

    function defaultRadialOptions() {
      vm.seriesData = [{
        data: [vm.unitCountAboveThreshold],
        dataLabels: {
          useHTML: true,
          borderWidth: 0,
          x: 0,
          y: -20,
          formatter: populateRadial,
          style: {
            color: '#797979',
            font: 'Roboto',
            fontWeight: 'bold',
            fontSize: 'x-large'
          }
        }
      }]

      vm.defaultRadialOptions = {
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
        series: vm.seriesData,
        title: {
          text: ''
        },
        yAxis: {
          currentMin: 0,
          currentMax: vm.unitCount,
          min: 0,
          max: vm.unitCount,
          title: {
            y: 140
          },
          stops: [
            [0.1, '#4A82B0'], // red
            [1, '#4A82B0'] // green
          ],
          lineWidth: 0,
          tickInterval: 15,
          tickPositioner: function () {
            var positions = []
            positions.push(vm.unitCountAboveThreshold)
            positions.push(vm.unitCount)
            this.max = vm.unitCount // resets the max value to redraw proper %
            return positions
          },
          tickPixelInterval: 400,
          tickWidth: 0,
          gridLineWidth: 0,
          gridLineColor: 'transparent',
          minorTickInterval: null,
          labels: {
            enabled: true,
            distance: 10,
            x: 0,
            formatter: function () {
              if (this.value == this.chart.yAxis[0].tickPositions[0]) { // eslint-disable-line
                return '<span style="color:#5C5C5C;">' + this.value + '</span>'
              } else {
                return '<span style="color:#5C5C5C;">' + this.value + '</span>'
              }
            },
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
    }

    vm.callPxChartApi = function () {
      chartLoader()
      var isCustomTimeframe = !(pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom === 'magnet')
      var dateType = pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected
      var startDate, endDate;

      if (isCustomTimeframe) {
        startDate = $filter('GetQuarterStartDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year,
          pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.quarter);
        endDate = $filter('GetQuarterEndDate')(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year,
          pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.quarter);
      }

      $rootScope.$broadcast('radial-timeframe-changed', { timeframe: "", widgetTypeId: "7" })

      var params = {
        'ClientId': clientId,
        'AccountId': accountId,
        'MagnetCategoryId': vm.radialCategory.id,
        'ParentClientId': parentClientId,
        'IsCustomTimeFrame': isCustomTimeframe,
        'CustomStartDate': startDate,
        'CustomEndDate': endDate,
        'SurveyDateKeyType': dateType,
        'ServicesSelected': multiservicewindowservice.GetServicesSelected()
      }
      multiservicewindowservice.UpdatePreviousSelectionToCurrent();
      radialPromise = chartNpsDataApi.getPxRadialWidgetData(params)
      radialPromise.$promise.then(callPxChartApiSuccess, errorMessage)
    }

    function callPxChartApiSuccess(data) {
      vm.errorMessage = false
      vm.chartData = data.response

      if (typeof data.response !== 'undefined' && data.response !== null) {
        vm.chartDataLoaded = true
        vm.showRadialChart = true
        vm.showDropdowns = true
        vm.chartLoading = false
        vm.setChartConfig(vm.chartData)
        if (pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom === 'custom') {
          var startTime = pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart
          var endTime = pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd
          var timeFrameStr = ''
          if (startTime.year === endTime.year && startTime.quarter === endTime.quarter) {
            timeFrameStr = startTime.year + " Q" + startTime.quarter
          }
          else {
            timeFrameStr = startTime.year + " Q" + startTime.quarter + " - " + endTime.year + " Q" + endTime.quarter
          }
          $rootScope.$broadcast('radial-timeframe-changed', { timeframe: timeFrameStr, widgetTypeId: "7" })
        }
        else if (data.response.radialTimeFrame !== null && data.response.radialTimeFrame !== "" && data.response.radialTimeFrame !== undefined) {
          $rootScope.$broadcast('radial-timeframe-changed', { timeframe: data.response.radialTimeFrame, widgetTypeId: "7" })
        }
      } else {
        vm.chartDataLoaded = false
        vm.chartLoading = false
      }
    }

    function replaceSeries() {
      defaultRadialOptions() // Calling this function to set the minPointLength to zero
      var seriesArray = vm.defaultRadialOptions.series
      seriesArray.splice(0, 1)
      seriesArray.push({
        data: [vm.unitCountAboveThreshold],
        dataLabels: {
          useHTML: true,
          borderWidth: 0,
          x: -0,
          y: -20,
          formatter: populateRadial,
          style: {
            color: '#797979',
            font: 'Roboto',
            fontWeight: 'bold',
            fontSize: 'x-large'
          }
        }
      })
    }

    vm.updateRadialData = function () {
      if (vm.dashboardType == DASHBOARD_TYPE.NURSE_SATISFACTION) { // eslint-disable-line
        _.each(vm.chartData.subscaleMeasureResponses, function (subscaleMeasureResponse) {
          if (subscaleMeasureResponse.subscaleMeasureId == vm.selectedCategory) { // eslint-disable-line
            vm.unitCountAboveThreshold = subscaleMeasureResponse.unitCountAboveThreshold
            vm.unitCount = subscaleMeasureResponse.unitCount
            vm.percentLabel = $filter('twoDecimalPointNumber')(subscaleMeasureResponse.percentage, vm.numberOfDecimals)
            errorValidation()
          }
        })
      }

      if (vm.selectedCategory === overallObject.id) {
        vm.unitCountAboveThreshold = vm.chartData.overall.unitCountAboveThreshold
        vm.unitCount = vm.chartData.overall.unitCount
        vm.percentLabel = $filter('twoDecimalPointNumber')(vm.chartData.overall.percentage, vm.numberOfDecimals)
        setPeerGroupMinimumRadial(vm.chartData.surveyItems, vm.percentLabel)
        errorValidation()
      } else {
        vm.chartData.surveyItems.forEach(function (surveyItem) {
          if (surveyItem.surveyItemId == vm.selectedCategory) { // eslint-disable-line
            vm.unitCountAboveThreshold = surveyItem.unitCountAboveThreshold
            vm.unitCount = surveyItem.unitCount
            vm.percentLabel = $filter('twoDecimalPointNumber')(surveyItem.percentage, vm.numberOfDecimals)
            var isLessThanMininmium = Boolean(surveyItem) && peergroup.hasNLessThanMinimumN(surveyItem)
            setPeerGroupMinimum(surveyItem, isLessThanMininmium, vm.percentLabel)
          }
          errorValidation()
        })
      }
    }

    vm.setChartConfig = function (radialResult) {
      vm.chartDataSurveyItems = radialResult.surveyItems
      var configWidgetDelegate = {}
      configWidgetDelegate[DASHBOARD_TYPE.PATIENT_SATISFACATION] = setChartConfigPatientSatisfaction
      configWidgetDelegate[DASHBOARD_TYPE.NURSE_SATISFACTION] = setChartConfigNurseSatisfaction
      configWidgetDelegate[DASHBOARD_TYPE.NURSE_SENSITIVE_CLINICAL_INDICATORS] = setChartConfigNurseSensitive
      configWidgetDelegate[DASHBOARD_TYPE.NURSE_SATIRISFACTION_ENG] = setChartConfigNurseSatisfactionEng
      if (configWidgetDelegate[vm.dashboardType]) configWidgetDelegate[vm.dashboardType](radialResult)

      var unitCountAboveIsValid = vm.unitCountAboveThreshold !== 'undefined' && vm.unitCountAboveThreshold !== null
      var unitCountIsvalid = vm.unitCount !== 'undefined' && vm.unitCount !== null
      var percentLabelIsValid = vm.percentLabel !== 'undefined' && vm.percentLabel !== null

      if (unitCountAboveIsValid && unitCountIsvalid && percentLabelIsValid) {
        defaultRadialOptions()
      } else {
        vm.showRadialChart = false
        vm.showDropdowns = true
        errorMessage()
      }
    }

    function setChartConfigPatientSatisfaction(radialResult) {
      vm.radialCategory.surveyItems = JSON.parse(JSON.stringify(vm.surveyItems))
      for (var i = vm.radialCategory.surveyItems.length - 1; i >= 0; i--) {
        var surveyItemId = vm.radialCategory.surveyItems[i].id
        var serviceId = vm.radialCategory.surveyItems[i].serviceId

        var item = _.find(radialResult.surveyItems, function (a) {
          if (a.serviceId === serviceId && a.surveyItemId === surveyItemId && a.percentage == null) {
            return a
          }
        })

        if (item !== null && typeof item !== 'undefined') {
          vm.radialCategory.surveyItems.splice(i, 1)
          radialResult.surveyItems.splice(radialResult.surveyItems.indexOf(item), 1)
        }


      }

      //Remove any questions that does not have data
      for (var i = vm.radialCategory.surveyItems.length - 1; i >= 0; i--) {
        var surveyItemId = vm.radialCategory.surveyItems[i].id
        var serviceId = vm.radialCategory.surveyItems[i].serviceId

        if (surveyItemId > 0) {
          var item = _.find(radialResult.surveyItems, function (a) {
            if (a.serviceId === serviceId && a.surveyItemId === surveyItemId) {
              return a
            }
          })

          if (item === null || typeof item === 'undefined') {
            vm.radialCategory.surveyItems.splice(i, 1)
          }
        }
      }

      if (radialResult.overall.percentage === null) {
        vm.chartDataLoaded = false
        errorMessage()
      } else {
        vm.unitCountAboveThreshold = radialResult.overall.unitCountAboveThreshold
        vm.unitCount = radialResult.overall.unitCount
        vm.percentLabel = $filter('twoDecimalPointNumber')(radialResult.overall.percentage, vm.numberOfDecimals)
        vm.tickPositions = [vm.unitCount, vm.unitCountAboveThreshold]
        setPeerGroupMinimumRadial(radialResult.surveyItems, vm.percentLabel)
      }
    }
    function setPeerGroupMinimumRadial(surveyItems, percentLabel) {
      var allIsLessThanMinimum = surveyItems.every(peergroup.hasNLessThanMinimumN)
      var peerGroupData = peergroup.getPeerGroupFromResults(surveyItems)
      setPeerGroupMinimum(peerGroupData, allIsLessThanMinimum && percentLabel)
    }

    function setPeerGroupMinimum(peerGroup, isLessThanMininmium, percentLabel) {
      var percentIsNumber = !isNaN(percentLabel)
      vm.isLessThanMininmium = Boolean(peerGroup) && isLessThanMininmium && percentIsNumber
      vm.peerGroupLabel = peergroup.getPeerGroupNFromData(peerGroup)
    }

    function setChartConfigNurseSatisfaction(radialResult) {
      _.each(vm.chartData.subscaleMeasureResponses, function (subscaleMeasureResponse) {
        if (subscaleMeasureResponse.subscaleMeasureId == vm.radialId) { // eslint-disable-line
          vm.unitCountAboveThreshold = subscaleMeasureResponse.unitCountAboveThreshold
          vm.unitCount = subscaleMeasureResponse.unitCount
          vm.percentLabel = $filter('twoDecimalPointNumber')(subscaleMeasureResponse.percentage, vm.numberOfDecimals)
          vm.tickPositions = [vm.unitCount, vm.unitCountAboveThreshold]
        }
      })
    }

    function setChartConfigNurseSatisfactionEng(radialResult) {
      vm.unitCountAboveThreshold = vm.chartData.unitCountAboveThreshold
      vm.unitCount = vm.chartData.unitCount
      vm.percentLabel = $filter('twoDecimalPointNumber')(vm.chartData.percentage, vm.numberOfDecimals)
      vm.tickPositions = [vm.unitCount, vm.unitCountAboveThreshold]
    }

    function setChartConfigNurseSensitive(radialResult) {
      if (vm.chartData.categoryId == vm.radialId) { // eslint-disable-line
        vm.unitCountAboveThreshold = vm.chartData.unitCountAboveThreshold
        vm.unitCount = vm.chartData.unitCount
        vm.percentLabel = $filter('twoDecimalPointNumber')(vm.chartData.percentage, vm.numberOfDecimals)
        vm.tickPositions = [vm.unitCount, vm.unitCountAboveThreshold]
      }
    }

    function callNsatChartApi(nsatRadialConfiguration) {
      chartLoader()
      radialService.widgetPeergroup = null
      var benchmarkIsValid = typeof nsatRadialConfiguration.benchmark.id !== 'undefined' && nsatRadialConfiguration.benchmark.id !== null
      var metricIsValid = typeof nsatRadialConfiguration.metric !== 'undefined' && nsatRadialConfiguration.metric !== null
      if (benchmarkIsValid && metricIsValid) {
        chartNpsDataApi.getNsatRadialWidgetData({
          chartName: 'NsatRadials'
        }, {
          'CategoryId': vm.radialCategory.id,
          'ClientId': clientId,
          'UserId': userId,
          'Metric': nsatRadialConfiguration.metric.name,
          'ComparisonGroupId': nsatRadialConfiguration.benchmark.id
        }).$promise.then(callNsatChartApiSuccess, callNsatChartApieError)
      }
    }

    function callNsatChartApieError() {
      errorMessage()
      if (radialService.widgetPeergroup === null) {
        vm.widgetPeergroup = ''
      }
    }

    function callNsatChartApiSuccess(data) {
      vm.errorMessage = false
      vm.chartData = data.response
      if (typeof vm.chartData !== 'undefined' && vm.chartData !== null) {
        vm.chartDataLoaded = true
        vm.showRadialChart = true
        vm.showDropdowns = true
        vm.chartLoading = false
        vm.selectedCategory = vm.chartData.subscaleMeasureResponses[0].subscaleMeasureId
        radialService.widgetPeergroup = radialService.getNsatPeerGroup(vm.chartData)
        if (radialService.widgetPeergroup !== null) {
          vm.widgetPeergroup = radialService.widgetPeergroup
        }
        vm.setChartConfig(vm.chartData)
      } else {
        vm.chartDataLoaded = false
        vm.chartLoading = false
      }
    }

    function callNsciChartApi(nsciRadialConfiguration) {
      chartLoader()

      var isCustomTimeframe = !(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom === 'magnet')

      var startDate, endDate

      if (isCustomTimeframe) {
        startDate = $filter('GetQuarterStartDate')(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year,
          nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.quarter)
        endDate = $filter('GetQuarterEndDate')(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year,
          nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.quarter)
      }
      radialService.widgetPeergroup = null
      $rootScope.$broadcast('radial-timeframe-changed', { timeframe: "", widgetTypeId: "9" })
      if (
        (typeof nsciRadialConfiguration.benchmark !== 'undefined' && nsciRadialConfiguration.benchmark !== null) &&
        (typeof nsciRadialConfiguration.metric !== 'undefined' && nsciRadialConfiguration.metric !== null)
      ) {
        radialPromise = chartNpsDataApi.getNsciRadialWidgetData({
          chartName: 'NsciRadials'
        }, {
          'CategoryId': vm.radialCategory.id,
          'ClientId': clientId,
          'UserId': userId,
          'Metric': nsciRadialConfiguration.metric.name,
          'ComparisonGroupId': nsciRadialConfiguration.benchmark.id,
          'IsCustomTimeFrame': isCustomTimeframe,
          'CustomEndDate': endDate,
          'CustomStartDate': startDate
        })
        radialPromise.$promise.then(callNsciChartApiSuccess, callNsciChartApiError)
      }
    }

    function callNsciChartApiSuccess(data) {
      vm.errorMessage = false
      vm.chartData = data.response
      if (typeof vm.chartData !== 'undefined' && vm.chartData !== null) {
        vm.chartDataLoaded = true
        vm.chartLoading = false
        radialService.widgetPeergroup = radialService.getNsciPeerGroup(vm.chartData)
        if (radialService.widgetPeergroup !== null) {
          vm.widgetPeergroup = radialService.widgetPeergroup
        }
        vm.setChartConfig(vm.chartData)
        if (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom === 'custom') {
          var startTime = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart
          var endTime = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd
          var timeFrameStr = ''
          if (startTime.year === endTime.year && startTime.quarter === endTime.quarter) {
            timeFrameStr = startTime.year + " Q" + startTime.quarter
          }
          else {
            timeFrameStr = startTime.year + " Q" + startTime.quarter + " - " + endTime.year + " Q" + endTime.quarter
          }

          $rootScope.$broadcast('nsci-radial-timeframe-changed', { timeframe: timeFrameStr, widgetTypeId: "9" })
        }
        else if (data.response.radialTimeFrame != null && data.response.radialTimeFrame != "" && data.response.radialTimeFrame !== undefined) {
          $rootScope.$broadcast('nsci-radial-timeframe-changed', { timeframe: data.response.radialTimeFrame, widgetTypeId: "9" })
        }
      } else {
        vm.chartDataLoaded = false
        vm.chartLoading = false
      }
    }

    function callNsciChartApiError() {
      errorMessage()
      if (radialService.widgetPeergroup === null) {
        vm.widgetPeergroup = ''
      }
    }

    function callNsatEngChartApi(nsatEngRadialConfiguration) {
      chartLoader()
      radialService.widgetPeergroup = null;
      
      var currentAttempt = 1;
      var _LIMIT = 5;
      while ((!nsatEngRadialConfiguration.benchmark.id || !nsatEngRadialConfiguration.nurseRole.roleId) && currentAttempt < _LIMIT) {
        currentAttempt += 1;
        setTimeout(function () {
          console.log('sleeping for 1000 milliseconds in callNsatEngChartApi, currentAttempt: ' + currentAttempt);
        }, 1000)
      
      }
      chartNpsDataApi.getNsatEngRadialWidgetData({
        chartName: 'NsatEngagementRadials'
      }, {
        'CategoryId': vm.radialCategory.id,
        'ClientId': clientId,
        'UserId': userId,
        'NormId': nsatEngRadialConfiguration.benchmark.id,
        'RoleId': nsatEngRadialConfiguration.nurseRole.roleId,
      }).$promise.then(callNsatEngChartApiSuccess, callNsatEngChartApiError)

    }

    function callNsatEngChartApiSuccess(data) {
      vm.errorMessage = false
      vm.chartData = data.response
      if (typeof vm.chartData !== 'undefined' && vm.chartData !== null) {
        vm.chartDataLoaded = true
        vm.showRadialChart = true
        vm.showDropdowns = true
        vm.chartLoading = false
        radialService.widgetPeergroup = radialService.getNsatPeerGroup(vm.chartData)
        var formattedMonth = moment(data.response.surveyMonth, 'MM').format('MMMM')
        // $rootScope.$broadcast('radial-timeframe-changed', {timeframe: moment.monthsShort(data.response.surveyMonth -1) + ', ' + data.response.surveyYear, widgetTypeId: "13"})
        $rootScope.$broadcast('radial-timeframe-changed', { timeframe: formattedMonth + ', ' + data.response.surveyYear, widgetTypeId: "13" })

        if (radialService.widgetPeergroup !== null) {
          vm.widgetPeergroup = radialService.widgetPeergroup
        }
        vm.setChartConfig(vm.chartData)
      } else {
        vm.chartDataLoaded = false
        vm.chartLoading = false
      }
    }

    function callNsatEngChartApiError() {
      errorMessage("nsat")
      if (radialService.widgetPeergroup === null) {
        vm.widgetPeergroup = ''
      }
    }

    function errorMessage(dashboard) {
      if (cancellingPromise) {
        cancellingPromise = false
        return
      }
      vm.chartLoading = false
      vm.errorMessage = true
      if (dashboard === "nsat") {
        vm.noDataMessage = 'Due to no survey data or too few responses there is no data to report'
      }
      else {
        vm.noDataMessage = 'No results were returned for this chart'
      }
    }

    function chartLoader() {
      vm.chartDataLoaded = false
      vm.chartLoading = true
      vm.errorMessage = false
    }

    function errorValidation() {
      if (
        (vm.unitCountAboveThreshold !== 'undefined' && vm.unitCountAboveThreshold !== null) &&
        (vm.unitCount !== 'undefined' && vm.unitCount !== null) &&
        (vm.percentLabel !== 'undefined' && vm.percentLabel !== null)
      ) {
        vm.chartDataLoaded = true
        vm.showRadialChart = true
        vm.errorMessage = false
        replaceSeries()
      } else {
        vm.showRadialChart = false
        vm.showDropdowns = true
        vm.errorMessage = true
        vm.noDataMessage = 'No results were returned for this chart'
      }
    }

    function registerNurseSatisfaction() {
      vm.showDropdowns = true
      $scope.$on('nsat-radial-scent-widget-object-changed', function (event, nurseSatisfactionRadialScentService) {
        nsatRadialConfiguration = nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared
        if (typeof nsatRadialConfiguration !== 'undefined' && nsatRadialConfiguration !== null) {
          callNsatChartApi(nsatRadialConfiguration)
        } else {
          vm.chartDataLoaded = false
        }
      })
    }

    function registerNurseSensitive() {
      $scope.$on('nsci-radial-scent-widget-object-changed', function (event, nsciRadialScentService) {
        nsciRadialConfiguration = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared
        if (typeof nsciRadialConfiguration !== 'undefined' && nsciRadialConfiguration !== null) {
          if (radialPromise !== undefined && radialPromise !== null && radialPromise.$resolved === false) {
            radialPromise.$cancelRequest()
            cancellingPromise = true
          }
          callNsciChartApi(nsciRadialConfiguration)
        } else {
          vm.chartDataLoaded = false
        }
      })
    }

    function registerNurseSatisfactionEng() {
      $scope.$on('nsat-engagement-radial-scent-widget-object-changed', function (event, nsatEngagementRadialScentService) {
        nsatEngRadialConfiguration = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared
        if (nsatEngRadialConfiguration) {
          callNsatEngChartApi(nsatEngRadialConfiguration)
        } else {
          vm.chartDataLoaded = false
        }
      })
    }

    function registerPatientSatiscation() {
      $scope.$on('px-radial-scent-widget-object-changed', function () {
        if (radialPromise !== undefined && radialPromise !== null && radialPromise.$resolved === false) {
          radialPromise.$cancelRequest()
          cancellingPromise = true
        }
        vm.callPxChartApi()
        widgetChanged()
      })
      widgetChanged()
    }

    function setDefaultCategory() {
      if (!vm.radialCategory.surveyItems) return
      if (vm.radialCategory.surveyItems[0].id !== overallObject.id) {
        vm.radialCategory.surveyItems.unshift(overallObject)
      }
      vm.selectedCategory = 0
    }

    function widgetChanged() {
      setDefaultCategory()
    }

    registerWidgets()
    function registerWidgets() {
      var dashboardDelegate = {}
      dashboardDelegate[DASHBOARD_TYPE.PATIENT_SATISFACATION] = registerPatientSatiscation
      dashboardDelegate[DASHBOARD_TYPE.NURSE_SATISFACTION] = registerNurseSatisfaction
      dashboardDelegate[DASHBOARD_TYPE.NURSE_SENSITIVE_CLINICAL_INDICATORS] = registerNurseSensitive
      dashboardDelegate[DASHBOARD_TYPE.NURSE_SATIRISFACTION_ENG] = registerNurseSatisfactionEng

      if (dashboardDelegate[vm.dashboardType]) dashboardDelegate[vm.dashboardType]()
    }

    function populateRadial() {
      if (vm.isLessThanMininmium) {
        return '<span style="color:#797979;">' + vm.peerGroupLabel + '</span>'
      }
      if (vm.percentLabel <= 50) {
        return '<span style="color:#CC6A6A;">' + vm.percentLabel + '%</span>'
      } else {
        return '<span style="color:#4A82B0;">' + vm.percentLabel + '%</span>'
      }
    }

    vm.openRadilaUnitsDialog = function () {
      var dashboardType = vm.dashboardType
      switch (dashboardType) {
        case '2':
          dashboardType = 'px'
          break
        case '3':
          dashboardType = 'ndnqi'
          break
        case '4':
          dashboardType = 'nsci'
          break
        case '5':
          dashboardType = 'nsatEng'
          break
      }

      var surveyItem = _.find(vm.radialCategory.surveyItems, function (a) {
        if (a.id === vm.selectedCategory) {
          return a
        }
      })

      if (dashboardType === 'px') {
        var isCustomTimeframe = !(pxRadialScentService.prevMagnetCustom === 'magnet')
        var prevDateSelected = pxRadialScentService.prevDateType
        var startDate, endDate

        if (isCustomTimeframe) {
          startDate = $filter('GetQuarterStartDate')(pxRadialScentService.prevTimeframeStart.year, pxRadialScentService.prevTimeframeStart.quarter);
          endDate = $filter('GetQuarterEndDate')(pxRadialScentService.prevTimeframeEnd.year, pxRadialScentService.prevTimeframeEnd.quarter);
        }
      }

      if (dashboardType === 'nsci') {
        var isCustomTimeframe = !(nsciRadialScentService.prevMagnetCustom === 'magnet')
        var startDate, endDate

        if (isCustomTimeframe) {
          startDate = $filter('GetQuarterStartDate')(nsciRadialScentService.prevTimeframeStart.year,
            nsciRadialScentService.prevTimeframeStart.quarter)
          endDate = $filter('GetQuarterEndDate')(nsciRadialScentService.prevTimeframeEnd.year,
            nsciRadialScentService.prevTimeframeEnd.quarter)
        }
      }
      var info = {
        'clientId': clientId,
        'accountId': accountId,
        'magnetCategory': vm.radialCategory,
        'parentClientId': parentClientId,
        'surveyItem': surveyItem,
        'radialName': vm.radialCategoryName,
        'dashboard': dashboardType,
        'IsCustomTimeFrame': isCustomTimeframe,
        'SurveyDateKeyType': prevDateSelected
      }

      if (isCustomTimeframe === true) {
        info['CustomStartDate'] = startDate
        info['CustomEndDate'] = endDate
      }

      if (dashboardType === 'nsci') {
        info['nsciBenchmark'] = nsciRadialScentService.prevBenchmarkSelected
        info['metric'] = nsciRadialScentService.prevMetricSelected
      }

      if (dashboardType === 'ndnqi') {
        info['nsatBenchmark'] = nurseSatisfactionRadialScentService.prevBenchmarkSelected
        info['metric'] = nurseSatisfactionRadialScentService.prevMetricSelected
        info['nsatCategory'] = getSelectedName();
        info['selectedCategory'] = vm.selectedCategory;
      }

      if (dashboardType === 'nsatEng') {
        info['Norm'] = nsatEngagementRadialScentService.prevBenchmarkSelected
        info['UserId'] = userId
      }

      if (dashboardType === 'px') {
        info['ServicesSelected'] = multiservicewindowservice.GetPrevServicesSelected()
      }

      var modalInstance = $uibModal.open({
        component: "radialUnits",
        animation: true,
        resolve: {
          modalData: function () {
            return info
          }
        }
      });
    };

    function getSelectedName() {
      var retValue = '';
      vm.radialCategory.subscales.forEach(function (item) {
        if (item.id === vm.selectedCategory) {
          retValue = item.name;
        }
      });
      return retValue;
    }
  }
])