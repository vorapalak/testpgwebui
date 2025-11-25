angular.module('fieldBenchmarkPeergroupModule.controller', [
  'fieldBenchmarkPeergroupModule.service',
  'utilityModule.constants',
  'utilityModule.arrays'
]).controller('fieldBenchmarkPeergroupController', [
  '$rootScope',
  '$scope',
  '$sessionStorage',
  'benchmarkPeergroupService',
  'WIDGET_TYPE',
  '_',
  'siteService',
  'peergroupApi',
  'naturalSort',
  'serviceSelectionService',
  '$q',
  function (
    $rootScope,
    $scope,
    $sessionStorage,
    benchmarkPeergroupService,
    WIDGET_TYPE,
    _,
    siteService,
    peergroupApi,
    naturalSort,
    serviceSelectionService,
    $q) {
    var fieldVm = this

    fieldVm.benchmarkPeergroupService = benchmarkPeergroupService
    fieldVm.benchmarkPeergroupService.resetSelection()
    var defaultBenchmark = fieldVm.widgetDetail.benchmarks[0]
    var sort = naturalSort()

    initBenchmarks()

    function initBenchmarks () {
      if (fieldVm.npsWidgetTypeId == WIDGET_TYPE.PX_UNIT_PERFORMANCE && serviceSelectionService.serviceSelected) { // eslint-disable-line
        getPeerGroups(serviceSelectionService.serviceSelected.id)
      } else {
        setDefaultBenchmark()
      }
    }

    function setDefaultBenchmark () {
      if (typeof fieldVm.widgetDetail.benchmarks !== 'undefined' && fieldVm.widgetDetail.benchmarks !== null) {
        fieldVm.benchmarkPeergroup = _.sortBy(fieldVm.widgetDetail.benchmarks, function (benchmark) { return benchmark.name.toLowerCase() })

        if (fieldVm.npsWidgetTypeId == WIDGET_TYPE.NSCI_UNIT_PERFORMANCE || fieldVm.npsWidgetTypeId == WIDGET_TYPE.NSCI_RADIALS || fieldVm.npsWidgetTypeId == WIDGET_TYPE.NURSE_SAT_UNIT_PERFORMANCE || fieldVm.npsWidgetTypeId == WIDGET_TYPE.NURSE_SAT_RADIALS) { // eslint-disable-line
          fieldVm.benchmarkSelected = _.findWhere(fieldVm.benchmarkPeergroup, { name: 'All Hospitals' }) // eslint-disable-line

          if(fieldVm.benchmarkSelected == null || fieldVm.benchmarkSelected == 'undefined')
          {
            fieldVm.benchmarkSelected = _.findWhere(fieldVm.benchmarkPeergroup, { name: 'All U.S. Facilites' }) // eslint-disable-line
          }

          if(fieldVm.benchmarkSelected == null || fieldVm.benchmarkSelected == 'undefined')
          {
            fieldVm.benchmarkSelected = _.findWhere(fieldVm.benchmarkPeergroup, { name: 'All U.S. Facilities' }) // eslint-disable-line
          }
        } else if (fieldVm.npsWidgetTypeId == WIDGET_TYPE.NURSE_SAT_ENG_UNIT_PERFORMANCE || fieldVm.npsWidgetTypeId == WIDGET_TYPE.NURSE_SAT_ENG_RADIALS) { // eslint-disable-line
          fieldVm.benchmarkSelected = retrieveDefaultEngagementBenchmark()
        } else {
          fieldVm.benchmarkSelected = fieldVm.benchmarkPeergroup[0]
        }
        saveBenchmark()
      }
    }

    fieldVm.setBenchmark = function () {
      saveBenchmark()
    }

    function saveBenchmark () {
      benchmarkPeergroupService.benchmarkList = fieldVm.benchmarkPeergroup
      benchmarkPeergroupService.benchmarkSelected = fieldVm.benchmarkSelected
      benchmarkPeergroupService.widgetTypeId = fieldVm.npsWidgetTypeId
      fieldVm.onChange(benchmarkPeergroupService)
      $rootScope.$broadcast('magnet-benchmark-selection-changed', benchmarkPeergroupService)
    }

    $scope.$on('nsat-unit-perf-scent-reset', function (event, nurseSatisfactionUnitPerfScentService) {
      var benchmarkToFind = nurseSatisfactionUnitPerfScentService.prevBenchmarkSelected
      var widgetTypeId = nurseSatisfactionUnitPerfScentService.nsatUnitPerfScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('nsat-radial-scent-reset', function (event, nurseSatisfactionRadialScentService) {
      var benchmarkToFind = nurseSatisfactionRadialScentService.prevBenchmarkSelected
      var widgetTypeId = nurseSatisfactionRadialScentService.nsatRadialScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('nsci-unit-perf-scent-reset', function (event, nsciUnitPerfScentService) {
      var benchmarkToFind = nsciUnitPerfScentService.prevBenchmarkSelected
      var widgetTypeId = nsciUnitPerfScentService.nsciUnitPerfScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('nsci-radial-scent-reset', function (event, nsciRadialScentService) {
      var benchmarkToFind = nsciRadialScentService.prevBenchmarkSelected
      var widgetTypeId = nsciRadialScentService.nsciRadialScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('nsat-engagement-radial-scent-reset', function (event, nsatEngagementRadialScentService) {
      var benchmarkToFind = nsatEngagementRadialScentService.prevBenchmarkSelected
      var widgetTypeId = nsatEngagementRadialScentService.nsatEngagementRadialScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('nsat-engagement-unit-perf-scent-reset', function (event, nsatEngagementUnitPerfScentService) {
      var benchmarkToFind = nsatEngagementUnitPerfScentService.prevBenchmarkSelected
      var widgetTypeId = nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared.widgetTypeId
      if (typeof benchmarkToFind !== 'undefined' && benchmarkToFind !== null) {
        resetFieldBenchmark(benchmarkToFind, widgetTypeId)
      }
    }, true)

    $scope.$on('px-unit-perf-service-selection-changed', function (event, serviceSelectionService) {
      fieldVm.benchmarkPeergroupService.resetSelection()
      var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null
      if (serviceId !== null) {
        getPeerGroups(serviceId)
      }
    }, true)

    $scope.$on('px-radial-service-selection-changed', function (event, serviceSelectionService) {
      fieldVm.benchmarkPeergroupService.resetSelection()
      var serviceId = (serviceSelectionService.serviceSelected) ? serviceSelectionService.serviceSelected.id : null
      if (serviceId !== null) {
        getPeerGroups(serviceId)
      }
    }, true)

    $scope.$on('px-unit-perf-scent-reset', function (event, pxUnitPerfScentService) {
      var prevBenchmarkSelected = pxUnitPerfScentService.prevBenchmarkSelected
      var widgetTypeId = pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.widgetTypeId
      if (fieldVm.npsWidgetTypeId !== widgetTypeId) {
        return
      }
      if (prevBenchmarkSelected && fieldVm.npsWidgetTypeId === widgetTypeId) {
        getPeerGroups(pxUnitPerfScentService.prevServiceSelected.id).then(function () {
          customResetFieldBenchmark(prevBenchmarkSelected, widgetTypeId)
        })
      }
    }, true)

    function customResetFieldBenchmark (prevBenchmarkSelected, widgetTypeId) {
      if (!prevBenchmarkSelected && fieldVm.npsWidgetTypeId !== widgetTypeId) return
      var prevBenchmark = fieldVm.benchmarkPeergroup.filter(function (benchmark) {
        return benchmark.id === prevBenchmarkSelected.id
      })[0]
      if (!prevBenchmark) fieldVm.benchmarkPeergroup.unshift(prevBenchmarkSelected)

      resetFieldBenchmark(prevBenchmark, widgetTypeId)
    }

    function resetFieldBenchmark (benchmarkToFind, widgetTypeId) {
      if (fieldVm.npsWidgetTypeId == widgetTypeId) { //eslint-disable-line
        fieldVm.benchmarkSelected = benchmarkToFind
        benchmarkPeergroupService.benchmarkSelected = fieldVm.benchmarkSelected
      }
    }
    function getPeerGroups (serviceId) {
      var requestParameters = {
        'ServiceId': serviceId,
        'CssIds': siteService.getSitesWithPermission(serviceId)
      }
      return $q(function (resolve) {
        peergroupApi.queryByCss(requestParameters).$promise.then(function (data) {
          data = data.length > 0 ? data : [{ id: defaultBenchmark.id, label: defaultBenchmark.name }]

          fieldVm.benchmarkPeergroup =
            data.sort(sortPeerGroup).map(function (obj) {
              return {
                name: obj.label.trim(),
                id: obj.id
              }
            })
          benchmarkPeergroupService.benchmarkList = fieldVm.benchmarkPeergroup
          fieldVm.widgetDetail.benchmarks = benchmarkPeergroupService.benchmarkList
          setDefaultBenchmark()
          resolve()
        })
      })
    }

    function sortPeerGroup (a, b) {
      return sort(a.label, b.label)
    }

    function retrieveDefaultEngagementBenchmark () {
      var currentYear = moment().format('YYYY')
      var startYear = moment().format('YYYY')
      var exists = false
      var quarters = ['Oct', 'Jul', 'Apr', 'Jan']
      var selectedBenchmark = null

      while (currentYear > (startYear - 5) && !exists) {
        for (var index = 0; index < quarters.length; index++) {
          var benchmarkName = 'Nat\'l Nursing Excellence ' + quarters[index] + ' Avg ' + currentYear
          selectedBenchmark = _.findWhere(fieldVm.benchmarkPeergroup, { name: benchmarkName })
          if (selectedBenchmark != null) {
            exists = true
            break
          }
        }

        currentYear--
      }

      return (selectedBenchmark == null ? fieldVm.benchmarkPeergroup[0] : selectedBenchmark)
    }
  }])

