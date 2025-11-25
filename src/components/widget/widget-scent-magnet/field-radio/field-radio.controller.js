'use strict'

angular.module('fieldRadio.controller.module', [
  'pxExportForm.helper',
  'export.shared'
])
  .controller('fieldRadioController', [
    '$scope',
    'pxExportFormHelper',
    'pxRadialScentService',
    'nsciRadialScentService',
    function ($scope, helper, pxRadialScentService, nsciRadialScentService) {

      var vm = this

      // Default Radio button selection
      $scope.magnetCustom = 'custom'
      $scope.isVisible = true
      $scope.notValid_ = false
      $scope.IsClassApply = false

      vm.errorMessage = ''
      vm.timeframe = helper.getTimeframe(vm.dashboard);
      vm.selectedTimeframeStart = null
      vm.selectedTimeframeEnd = null
      $scope.showMagnetCustom = function (value, innerChange) {
        $scope.isVisible = value === 'Y'

        if (!innerChange) {
          vm.onChange({ selected: true })
        }
        $scope.isVisible = value === 'Y'

        pxRadialScentService.pxRadialScentWidgetObjectPrepared.magnetCustom = $scope.magnetCustom;
        nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.magnetCustom = $scope.magnetCustom;

        if ($scope.magnetCustom == "custom") {
          pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart = vm.selectedTimeframeStart;
          pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd = vm.selectedTimeframeEnd;

          nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart = vm.selectedTimeframeStart;
          nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd = vm.selectedTimeframeEnd;
        }
      }

      $scope.$watchCollection(function () {
        return vm.selectedTimeframeEnd
      },
        function (newval, oldval) {
          if (oldval != newval) {
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeEnd = vm.selectedTimeframeEnd;
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd = vm.selectedTimeframeEnd
          }
          if (oldval != null && newval != null) {
            vm.onChange({ selected: true })
          }
          if (oldval != null && newval != null) {
            $scope.IsClassApply = false
            $scope.notValid_ = false
          }
        }
      )

      $scope.$watchCollection(function () {
        return vm.selectedTimeframeStart
      },
        function (newval, oldval) {
          if (oldval != newval) {
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.timeStart = vm.selectedTimeframeStart
            nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart = vm.selectedTimeframeStart
          }
          if (oldval != null && newval != null) {
            vm.onChange({ selected: true })
          }
          if (oldval != null && newval != null) {
            $scope.IsClassApply = false
            $scope.notValid_ = false
          }
        }

      )

      $scope.$watchCollection(function () {
        return vm.timeframe
      }, function (timeframe) {
        if (timeframe.length < 1)
          return;

        var timeStart, timeEnd
        if (vm.dashboard == 'nsci') {
          var endTimeframe = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeEnd
          var startTimeframe = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.timeStart

          timeStart = {
            year: startTimeframe.year,
            quarter: startTimeframe.quarter
          }

          timeEnd = {
            year: endTimeframe.year,
            quarter: endTimeframe.quarter
          }
        }
        else if (vm.dashboard === 'px') {
          var endTimeframe = timeframe[0]
          var startTimeframe = timeframe[0]

          timeStart = {
            year: startTimeframe.year,
            quarter: startTimeframe.quarters[endTimeframe.quarters.length - 1].id
          }

          timeEnd = {
            year: endTimeframe.year,
            quarter: endTimeframe.quarters[endTimeframe.quarters.length - 1].id
          }
        }

        vm.selectedTimeframeStart = timeStart;
        vm.selectedTimeframeEnd = timeEnd;

        var start = angular.copy(vm.selectedTimeframeStart);
        pxRadialScentService.prevTimeframeStart = start;
        nsciRadialScentService.prevTimeframeStart = start

        if (pxRadialScentService.defaultTimeStart == null) {
          pxRadialScentService.defaultTimeStart = start
        }

        if (nsciRadialScentService.defaultTimeStart == null) {
          nsciRadialScentService.defaultTimeStart = start
        }

        var end = angular.copy(vm.selectedTimeframeEnd);
        pxRadialScentService.prevTimeframeEnd = end;
        nsciRadialScentService.prevTimeframeEnd = end

        if (pxRadialScentService.defaultTimeEnd == null) {
          pxRadialScentService.defaultTimeEnd = end
        }

        if (nsciRadialScentService.defaultTimeEnd == null) {
          nsciRadialScentService.defaultTimeEnd = end
        }

        var magnetCustom = $scope.magnetCustom;
        pxRadialScentService.prevMagnetCustom = magnetCustom;
        nsciRadialScentService.prevMagnetCustom = magnetCustom
      })

      $scope.$on('px-radial-scent-reset', resetTimeFrames)
      $scope.$on('magnet-reset-timeframe', resetTimeFrames)
      function resetTimeFrames() {
        var start = angular.copy(pxRadialScentService.prevTimeframeStart);
        vm.selectedTimeframeStart = start;

        var end = angular.copy(pxRadialScentService.prevTimeframeEnd);
        vm.selectedTimeframeEnd = end;

        var magnetCustom = pxRadialScentService.prevMagnetCustom;
        $scope.magnetCustom = magnetCustom;

        var isCustom = magnetCustom === 'magnet' ? 'N' : 'Y';
        $scope.showMagnetCustom(isCustom, true)
      }

      $scope.$on('nsci-radial-scent-reset', function () {
        var start = angular.copy(nsciRadialScentService.prevTimeframeStart)
        vm.selectedTimeframeStart = start

        var end = angular.copy(nsciRadialScentService.prevTimeframeEnd)
        vm.selectedTimeframeEnd = end

        var magnetCustom = nsciRadialScentService.prevMagnetCustom
        $scope.magnetCustom = magnetCustom

        var isCustom = magnetCustom === 'magnet' ? 'N' : 'Y'
        $scope.showMagnetCustom(isCustom, true)
      })

      $scope.$on('nsci-radial-timefame-select-invalid', showInvalidCustomMessage)
      $scope.$on('radial-timefame-select-invalid', showInvalidCustomMessage)
      function showInvalidCustomMessage() {
        vm.errorMessage = 'Please choose an ending quarter on or after the starting quarter.'
        $scope.notValid_ = true
        $scope.IsClassApply = true
      }

      $scope.$on('nsci-radial-timefame-select-greater-than-maximum', showGreaterThanMaxCustomMessage)
      function showGreaterThanMaxCustomMessage() {
        vm.errorMessage = 'Please update your selections to no more than 8 quarters.'
        $scope.notValid_ = true
        $scope.IsClassApply = true
      }
    }])