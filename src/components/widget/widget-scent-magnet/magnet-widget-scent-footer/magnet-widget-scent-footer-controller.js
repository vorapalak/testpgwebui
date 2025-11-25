'use strict'

angular.module('magnetSoiFooterModule.controller', [])
  .controller('magnetSoiFooterController', [
    '$rootScope',
    '$scope',
    '$state',
    '$sessionStorage',
    'ivhTreeviewMgr',
    'serviceSelectionService',
    'categorySurveyItemService',
    'unitService',
    'benchmarkPeergroupService',
    'unitTypeUnitService',
    'anccCategoryService',
    'benchmarkMetricTypeService',
    'measureService',
    'unitSearchService',
    'pxRadialScentService',
    'pxUnitPerfScentService',
    'nurseSatisfactionRadialScentService',
    'nurseSatisfactionUnitPerfScentService',
    'nsciRadialScentService',
    'nsciUnitPerfScentService',
    'nsatEngagementRadialScentService',
    'nsatEngagementUnitPerfScentService',
    'magnetSoiFooterService',
    'scentMagnetService',
    'WIDGET_TYPE',
    'multiservicewindowservice',
    function ($rootScope,
              $scope,
              $state,
              $sessionStorage,
              ivhTreeviewMgr,
              serviceSelectionService,
              categorySurveyItemService,
              unitService,
              benchmarkPeergroupService,
              unitTypeUnitService,
              anccCategoryService,
              benchmarkMetricTypeService,
              measureService,
              unitSearchService,
              pxRadialScentService,
              pxUnitPerfScentService,
              nurseSatisfactionRadialScentService,
              nurseSatisfactionUnitPerfScentService,
              nsciRadialScentService,
              nsciUnitPerfScentService,
              nsatEngagementRadialScentService,
              nsatEngagementUnitPerfScentService,
              magnetSoiFooterService,
              scentMagnetService,
              WIDGET_TYPE,
              multiservicewindowservice) {
      var soiFooterVm = this
      soiFooterVm.magnetSoiFooterService = magnetSoiFooterService
      soiFooterVm.magnetSoiFooterService.resetSelection()
      setConfirmCancelInitStates()

      sendWidgetObjectPrepared(soiFooterVm.npsWidgetTypeId)

      function setConfirmCancelInitStates () {
        soiFooterVm.confirmState = magnetSoiFooterService.submit
        soiFooterVm.cancelState = magnetSoiFooterService.cancel
      }

      soiFooterVm.confirm = function (widgetTypeId) {
        var isValid = !(widgetTypeId == 7 || widgetTypeId == 9)
        if (widgetTypeId == 7 || widgetTypeId == 9) {
          if(widgetTypeId == 7)
          {
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.servicesSelected = multiservicewindowservice.currServiceSelections;
            if (pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom === "magnet") {
              isValid = true;
            }
            else if (pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year >
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year ||
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year ===
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year &&
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.quarter >
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.quarter) {
              magnetSoiFooterService.cancel = false
              $rootScope.$broadcast('radial-timefame-select-invalid')
            } else {
              isValid = true
              $rootScope.$broadcast('radial-timeframe-changed', {timeframe: '', widgetTypeId: null})
            }
          }
          if(widgetTypeId == 9)
          {
            if (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom === "magnet") {
              isValid = true;
            }
            else if (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year >
              nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year ||
              nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year ===
              nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year &&
              nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.quarter >
              nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.quarter) {
              magnetSoiFooterService.cancel = false
              $rootScope.$broadcast('nsci-radial-timefame-select-invalid')
            } else if((nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.quarter - 3)
                      + (4 - nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.quarter) 
                      + 4 * (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year 
                            - nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year) > 8) {
              magnetSoiFooterService.cancel = false
              $rootScope.$broadcast('nsci-radial-timefame-select-greater-than-maximum')
            } else {
              isValid = true
              $rootScope.$broadcast('nsci-radial-timeframe-changed', {timeframe: '', widgetTypeId: null})
            }
          }
        }

        if (isValid)
        {
          sendWidgetObjectPrepared(widgetTypeId)
        }
      }

      function sendWidgetPxUnitPerformance () {
        pxUnitPerfScentService.prevServiceSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service
        pxUnitPerfScentService.prevBenchmarkSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark
        pxUnitPerfScentService.prevCategorySelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category
        pxUnitPerfScentService.prevSurveyItemSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units = unitService.unitSelected
        pxUnitPerfScentService.prevUnitSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units
        pxUnitPerfScentService.prevUnitList = unitService.unitList
        pxUnitPerfScentService.prevDateTypeSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateType
        pxUnitPerfScentService.prevBreakoutTypeSelected = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType
        $rootScope.$broadcast('px-unit-perf-scent-widget-object-changed', pxUnitPerfScentService)
      }

      // Send the selected values
      function sendWidgetPxRadials () {
        pxRadialScentService.prevDateType = pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected

        var magnetCustom = pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom;
        pxRadialScentService.prevMagnetCustom = magnetCustom;

        if (magnetCustom === 'magnet') {
          pxRadialScentService.prevTimeframeStart = pxRadialScentService.defaultTimeStart
          pxRadialScentService.prevTimeframeEnd = pxRadialScentService.defaultTimeEnd

          $rootScope.$broadcast('magnet-reset-timeframe', pxRadialScentService)
        } else {
          var start = angular.copy(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart);
          pxRadialScentService.prevTimeframeStart = start;
          var end = angular.copy(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd);
          pxRadialScentService.prevTimeframeEnd = end;
        }
        $rootScope.$broadcast('px-radial-scent-widget-object-changed', pxRadialScentService);
      }

      function sendWidgetNsciUnitPerformance () {
        nsciUnitPerfScentService.prevMetricSelected = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.metric
        nsciUnitPerfScentService.prevBenchmarkSelected = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.benchmark
        nsciUnitPerfScentService.prevMeasureSelected = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.measure
        nsciUnitPerfScentService.prevUnitTypeSelected = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.unitType
        nsciUnitPerfScentService.prevUnitList = unitTypeUnitService.unitList
        nsciUnitPerfScentService.prevUnitSelected = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.units
        $rootScope.$broadcast('nsci-unit-perf-scent-widget-object-changed', nsciUnitPerfScentService)
      }

      function sendWidgetNurseRadials () {
        nsciRadialScentService.prevMetricSelected = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.metric
        nsciRadialScentService.prevBenchmarkSelected = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.benchmark

        var magnetCustom = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom
        nsciRadialScentService.prevMagnetCustom = magnetCustom

        if (magnetCustom === 'magnet') {
          nsciRadialScentService.prevTimeframeStart = nsciRadialScentService.defaultTimeStart
          nsciRadialScentService.prevTimeframeEnd = nsciRadialScentService.defaultTimeEnd

          $rootScope.$broadcast('nsci-radial-scent-reset', nsciRadialScentService)
        } else {
          var start = angular.copy(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart)
          nsciRadialScentService.prevTimeframeStart = start
          var end = angular.copy(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd)
          nsciRadialScentService.prevTimeframeEnd = end
        }

        $rootScope.$broadcast('nsci-radial-scent-widget-object-changed', nsciRadialScentService)
      }

      function sendWidgetNurseSatUnitPerformance () {
        nurseSatisfactionUnitPerfScentService.prevMetricSelected = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.metric
        nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.benchmark
        nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.categories
        nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.unitType
        nurseSatisfactionUnitPerfScentService.prevUnitList = unitTypeUnitService.unitList
        nurseSatisfactionUnitPerfScentService.prevUnitSelected = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.units
        $rootScope.$broadcast('nsat-unit-perf-scent-widget-object-changed', nurseSatisfactionUnitPerfScentService)
      }

      function sendWidgetNurseSatRadials () {
        nurseSatisfactionRadialScentService.prevMetricSelected = nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric
        nurseSatisfactionRadialScentService.prevBenchmarkSelected = nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.benchmark
        $rootScope.$broadcast('nsat-radial-scent-widget-object-changed', nurseSatisfactionRadialScentService)
      }

      function sendWidgetNurseSatEngUnitPerformance () {
        nsatEngagementUnitPerfScentService.prevBenchmarkSelected = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark
        nsatEngagementUnitPerfScentService.prevAnccCategorySelected = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.categories
        nsatEngagementUnitPerfScentService.prevUnitSelected = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.units
        nsatEngagementUnitPerfScentService.prevRoleSelected = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.nurseRole
        $rootScope.$broadcast('nsat-engagement-unit-perf-scent-widget-object-changed', nsatEngagementUnitPerfScentService)
      }

      function sendWidgetNurseSatEngRadials () {
        var currentAttempt = 1;
        var _LIMIT = 5;
        while ((!nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark || !nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole) && currentAttempt < _LIMIT) {
          if(!nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark)
            console.log('nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark is null');

          if(!nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole)
            console.log('nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole is null');

          currentAttempt += 1;
          setTimeout(function () {
            console.log('sleeping for 1000 milliseconds in sendWidgetNurseSatEngRadials, currentAttempt: ' + currentAttempt);
          }, 1000)
        }

        nsatEngagementRadialScentService.prevBenchmarkSelected = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark;
        nsatEngagementRadialScentService.prevRoleSelected = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole;
        $rootScope.$broadcast('nsat-engagement-radial-scent-widget-object-changed', nsatEngagementRadialScentService)
      }

      function sendWidgetObjectPrepared (widgetTypeId) {
        var sendWidgetDelegate = {}
        sendWidgetDelegate[WIDGET_TYPE.PX_UNIT_PERFORMANCE] = sendWidgetPxUnitPerformance
        sendWidgetDelegate[WIDGET_TYPE.PX_RADIALS] = sendWidgetPxRadials
        sendWidgetDelegate[WIDGET_TYPE.NSCI_UNIT_PERFORMANCE] = sendWidgetNsciUnitPerformance
        sendWidgetDelegate[WIDGET_TYPE.NSCI_RADIALS] = sendWidgetNurseRadials
        sendWidgetDelegate[WIDGET_TYPE.NURSE_SAT_UNIT_PERFORMANCE] = sendWidgetNurseSatUnitPerformance
        sendWidgetDelegate[WIDGET_TYPE.NURSE_SAT_RADIALS] = sendWidgetNurseSatRadials
        sendWidgetDelegate[WIDGET_TYPE.NURSE_SAT_ENG_UNIT_PERFORMANCE] = sendWidgetNurseSatEngUnitPerformance
        sendWidgetDelegate[WIDGET_TYPE.NURSE_SAT_ENG_RADIALS] = sendWidgetNurseSatEngRadials
        if (sendWidgetDelegate[widgetTypeId]) sendWidgetDelegate[widgetTypeId]()
      }

      // function to hide the SOI on-click of submit button
      soiFooterVm.hideScent = function (widgetTypeId) {
        if (widgetTypeId == 7) {
          if (pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom === "magnet") {
            $scope.$emit('close-SOI', {setvalue: false})
          }
          else if (!(pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year >
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year ||
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.year ===
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.year &&
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart.quarter >
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd.quarter)) {
            $scope.$emit('close-SOI', {setvalue: false})
          }
        }
        else if(widgetTypeId == 9) {
          if (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom === "magnet") {
            $scope.$emit('close-SOI', {setvalue: false})
          }
          else if (!(nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year >
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year ||
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year ===
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year &&
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.quarter >
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.quarter) && 
            !((nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.quarter - 3)
            + (4 - nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.quarter) 
            + 4 * (nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd.year 
                  - nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart.year) > 8)) {
              $scope.$emit('close-SOI', {setvalue: false})
          }
        }
        else {
          $scope.$emit('close-SOI', {setvalue: false})

        }
      }

      // method to disable the enabled buttons
      soiFooterVm.disableEnabledButtons = function (npsWidgetTypeId) {
        setDisableEnabledButtons(npsWidgetTypeId)
      }
      function setDisableEnabledButtons (npsWidgetTypeId) {
        if (soiFooterVm.npsWidgetTypeId === npsWidgetTypeId) {
          soiFooterVm.confirmState = true
          soiFooterVm.cancelState = true;
        }
      }

      // Enabling the disabled buttons on user selection
      $scope.$on('magnet-footer-service-changed', function (event, npsWidgetTypeId) {
        setConfirmCancelButtons(npsWidgetTypeId)
      }, true)

      function setConfirmCancelButtons (npsWidgetTypeId) {
        if (soiFooterVm.npsWidgetTypeId == npsWidgetTypeId) {
          soiFooterVm.confirmState = !magnetSoiFooterService.submit
          soiFooterVm.cancelState = !magnetSoiFooterService.cancel
        }
      }

      soiFooterVm.cancel = function (widgetTypeId) {
        setFieldsToPreviousState(widgetTypeId)
      }

      function setPrevPxUnitPerformance () {
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.service = pxUnitPerfScentService.prevServiceSelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.category = pxUnitPerfScentService.prevCategorySelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.benchmark = pxUnitPerfScentService.prevBenchmarkSelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.surveyItem = pxUnitPerfScentService.prevSurveyItemSelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.units = pxUnitPerfScentService.prevUnitSelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateType = pxUnitPerfScentService.prevDateTypeSelected
        pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.breakoutType = pxUnitPerfScentService.prevBreakoutTypeSelected
        $rootScope.$broadcast('px-unit-perf-scent-reset', pxUnitPerfScentService)
      }

      function setPrevNsciUnitPerformance () {
        nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.metric = nsciUnitPerfScentService.prevMetricSelected
        nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.benchmark = nsciUnitPerfScentService.prevBenchmarkSelected
        nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.measure = nsciUnitPerfScentService.prevMeasureSelected
        nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.unitType = nsciUnitPerfScentService.prevUnitTypeSelected
        unitTypeUnitService.unitList = nsciUnitPerfScentService.prevUnitList
        nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.units = nsciUnitPerfScentService.prevUnitSelected
        $rootScope.$broadcast('nsci-unit-perf-scent-reset', nsciUnitPerfScentService)
      }

      function setPrevNsciRadials () {
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.metric = nsciRadialScentService.prevMetricSelected
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.benchmark = nsciRadialScentService.prevBenchmarkSelected

        var start = angular.copy(nsciRadialScentService.prevTimeframeStart)
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart = start

        var end = angular.copy(nsciRadialScentService.prevTimeframeEnd)
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd = end

        var magnetCustom = nsciRadialScentService.prevMagnetCustom
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom = magnetCustom

        $rootScope.$broadcast('nsci-radial-scent-reset', nsciRadialScentService)
      }

      function setPrevNurseSatUnitPerformance () {
        nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.metric = nurseSatisfactionUnitPerfScentService.prevMetricSelected
        nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.benchmark = nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected
        nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.categories = nurseSatisfactionUnitPerfScentService.prevAnccCategorySelected
        nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.unitType = nurseSatisfactionUnitPerfScentService.prevUnitTypeSelected
        unitTypeUnitService.unitList = nurseSatisfactionUnitPerfScentService.prevUnitList
        nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.units = nurseSatisfactionUnitPerfScentService.prevUnitSelected
        $rootScope.$broadcast('nsat-unit-perf-scent-reset', nurseSatisfactionUnitPerfScentService)
      }

      function setPrevNurseSatRadials () {
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.metric = nurseSatisfactionRadialScentService.prevMetricSelected
        nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.benchmark = nurseSatisfactionRadialScentService.prevBenchmarkSelected
        $rootScope.$broadcast('nsat-radial-scent-reset', nurseSatisfactionRadialScentService)
      }

      function setPrevNurseSatEngUnitPerformance () {
        nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.benchmark = nsatEngagementUnitPerfScentService.prevBenchmarkSelected
        nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.categories = nsatEngagementUnitPerfScentService.prevAnccCategorySelected
        nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.units = nsatEngagementUnitPerfScentService.prevUnitSelected
        nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.nurseRole = nsatEngagementUnitPerfScentService.prevRoleSelected

        $rootScope.$broadcast('nsat-engagement-unit-perf-scent-reset', nsatEngagementUnitPerfScentService)
      }

      function setPrevNurseSatEngRadials () {
        nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.benchmark = nsatEngagementRadialScentService.prevBenchmarkSelected
        nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.nurseRole = nsatEngagementRadialScentService.prevRoleSelected
        $rootScope.$broadcast('nsat-engagement-radial-scent-reset', nsatEngagementRadialScentService)
      }

      function setPrevWidgetPxRadials () {
         var start = angular.copy(pxRadialScentService.prevTimeframeStart);
         pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart = start;

         var end = angular.copy(pxRadialScentService.prevTimeframeEnd);
         pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd = end;

        var magnetCustom = pxRadialScentService.prevMagnetCustom;
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom = magnetCustom;

        var dateType = pxRadialScentService.prevDateType;
        pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected = dateType;

        multiservicewindowservice.ResetToPreviousSelections();
        $rootScope.$broadcast('px-radial-scent-reset', pxRadialScentService)
      }

      function setFieldsToPreviousState (widgetTypeId) {
        var setFieldPreviousDelegate = {}
        setFieldPreviousDelegate[WIDGET_TYPE.PX_UNIT_PERFORMANCE] = setPrevPxUnitPerformance
        setFieldPreviousDelegate[WIDGET_TYPE.PX_RADIALS] = setPrevWidgetPxRadials
        setFieldPreviousDelegate[WIDGET_TYPE.NSCI_UNIT_PERFORMANCE] = setPrevNsciUnitPerformance
        setFieldPreviousDelegate[WIDGET_TYPE.NSCI_RADIALS] = setPrevNsciRadials
        setFieldPreviousDelegate[WIDGET_TYPE.NURSE_SAT_UNIT_PERFORMANCE] = setPrevNurseSatUnitPerformance
        setFieldPreviousDelegate[WIDGET_TYPE.NURSE_SAT_RADIALS] = setPrevNurseSatRadials
        setFieldPreviousDelegate[WIDGET_TYPE.NURSE_SAT_ENG_UNIT_PERFORMANCE] = setPrevNurseSatEngUnitPerformance
        setFieldPreviousDelegate[WIDGET_TYPE.NURSE_SAT_ENG_RADIALS] = setPrevNurseSatEngRadials
        if (setFieldPreviousDelegate[widgetTypeId]) setFieldPreviousDelegate[widgetTypeId]()
      }
    }])