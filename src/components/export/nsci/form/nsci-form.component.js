/* global URL */

angular.module('export.nsci.form.component', [
  'export.shared',
  'userProfileModule',
  'utilityModule',
  'nsciUnitTypesApi',
  'nsciMeasureApi',
  'nsciBenchmarkApi',
  'nsciMetricApi',
  'npsExportTimeframeApi',
  'nsciExportApi'
]).component('nsciForm', {
  templateUrl: 'components/export/nsci/form/nsci-form.component.html',
  controller: [
    '$scope',
    '$window',
    '_',
    'userProfileService',
    'nsciUnitTypesApi',
    'nsciMeasureApi',
    'nsciBenchmarkApi',
    'nsciMetricApi',
    'npsExportTimeframeApi',
    '$uibModal',
    '$q',
    'globalMessagesService',
    'nsciExportApi',
    '$scope',
    'timeFrameUtility',
    function NsciFormController(
      $scope,
      $window,
      _,
      userProfile,
      unitTypesApi,
      measureApi,
      benchmarkApi,
      metricApi,
      timeframeApi,
      $uibModal,
      $q,
      globalMessagesService,
      nsciExportApi,
      scope,
      timeFrameUtility
    ) {
      const self = this
      var ready = true
      self.scope = scope
      self.unitTypes = null
      self.units = null
      self.numbers = null
      self.measures = null
      self.benchmarks = null
      self.metrics = null
      self.timeframe = null
      self.selectedMetric = null
      self.selectedBenchmark = null
      self.selectedNumber = null
      self.selectedTimeframeStart = null
      self.selectedTimeframeEnd = null

      self.$onInit = onInit
      self.unitTypesChanged = unitTypesChanged
      self.cancel = cancel
      self.submit = submit
      self.isReady = isReady
      self.getSelectedOptions = getSelectedOptions
      self.getSelectedValues = getSelectedValues
      self.createExport = createExport
      self.getExportErrorMessage = getExportErrorMessage
      self.isEmpty = isEmpty

      var numberOfQuarters = 8;

      function onInit() {
        self.unitTypes = unitTypesApi.query({ clientId: userProfile.clientId })
        self.units = []
        self.numbers = [{ label: 1 }, { label: 2 }, { label: 3 }, { label: 4 }]
        self.measures = measureApi.query()
        self.metrics = metricApi.query()
        self.benchmarks = benchmarkApi.query()
        self.timeframe = timeframeApi.nscicustomtimeframequery()

        self.metrics.$promise.then(selectDefaultMetric)
        self.benchmarks.$promise.then(selectDefaultBenchmark)
        self.selectedNumber = self.numbers[0]
        self.timeframe.$promise
          .then(selectDefaultTimeframeEnd)
          .then(selectDefaultTimeframeStart)
      }

      function unitTypesChanged(selectedUnitTypes) {
        self.units = getUnits(selectedUnitTypes)
      }

      function cancel() {
        $window.history.back()
      }

      function selectDefaultBenchmark(benchmarks) {
        self.selectedBenchmark = benchmarks[0]

        if (_.findWhere(benchmarks, { label: 'All Hospitals' }) != null) {
          self.selectedBenchmark = _.findWhere(benchmarks, { label: 'All Hospitals' })
        }

        if (_.findWhere(benchmarks, { label: 'All U.S. Facilites' }) != null) {
          self.selectedBenchmark = _.findWhere(benchmarks, { label: 'All U.S. Facilites' })
        }

        if (_.findWhere(benchmarks, { label: 'All U.S. Facilities' }) != null) {
          self.selectedBenchmark = _.findWhere(benchmarks, { label: 'All U.S. Facilities' })
        }
      }

      function selectDefaultMetric(metrics) {
        self.selectedMetric = metrics[0].id
      }

      function selectDefaultTimeframeStart() {
        var yearQuarter = timeFrameUtility.getCorrespondingYearQuarterStart(self.selectedTimeframeEnd.quarter, self.selectedTimeframeEnd.year, numberOfQuarters);

        self.selectedTimeframeStart = {
          year: yearQuarter.year,
          quarter: yearQuarter.quarter
        }
      }

      function selectDefaultTimeframeEnd() {
        var today = new Date();;
        var endtTimeframe = timeFrameUtility.getQuarterYear(today);

        self.selectedTimeframeEnd = {
          year: endtTimeframe.year,
          quarter: endtTimeframe.quarter
        }
      }

      function isReady() {
        return ready &&
          self.measures.$resolved !== false &&
          self.unitTypes.$resolved !== false &&
          self.timeframe.$resolved !== false
      }

      function submit() {
        if (scope.form.$invalid) return

        ready = false

        const modal = $uibModal.open({
          backdrop: 'static',
          component: 'nsciDialog'
        })

        const cancellation = $q.defer()

        modal.result.then(function () {
          cancellation.resolve()
        })

        const options = getSelectedValues()

        createExport(options, cancellation.promise)
          .then(function (blob) {
            if ($window.navigator && $window.navigator.msSaveOrOpenBlob) {
              $window.navigator.msSaveOrOpenBlob(blob, 'NurseSensitiveClinicalIndicators.pdf')
            } else {
              var URL = $window.URL
              var downloadUrl = URL.createObjectURL(blob)
              $window.open(downloadUrl)
            }
          }, function (errorMessage) {
            if (!errorMessage) return
            globalMessagesService.addMessage(errorMessage, 'error')
          })
          .finally(function () {
            modal.dismiss()
            scope.form.$setPristine(true)
            ready = true
          })
      }

      function getUnits(unitTypes) {
        const copy = nArity(1, angular.copy)
        const units = unitTypes.reduce(function (units, unitType) {
          const unitsClone = unitType.units.map(copy)
          return units.concat(unitsClone)
        }, [])

        return _.sortBy(units, function (unit) { return unit.label.toLowerCase() })
      }

      function nArity(arity, fn) {
        return function () {
          return fn.apply(null, Array.prototype.slice.call(arguments, 0, arity))
        }
      }

      function getSelectedValues() {
        return {
          benchmarkId: self.selectedBenchmark.id,
          unitsIds: getSelectedOptions(self.units),
          measuresIds: getSelectedOptions(self.measures),
          unitsTypeIds: getSelectedOptions(self.unitTypes),
          metric: self.selectedMetric,
          timeframeStartYear: self.selectedTimeframeStart.year,
          timeframeStartQuarterId: self.selectedTimeframeStart.quarter,
          timeframeEndYear: self.selectedTimeframeEnd.year,
          timeframeEndQuarterId: self.selectedTimeframeEnd.quarter,
          numberOfUnits: self.selectedNumber.label
        }
      }

      function getSelectedOptions(collection) {
        return collection.map(function (obj) {
          if (obj.selected) {
            return obj.id
          }
        }).filter(function (item) {
          return Boolean(item)
        })
      }

      function createExport(options, cancellation) {
        const optionsAndAccount = angular.extend({}, options, {
          clientId: userProfile.clientId
        })

        return nsciExportApi.createExport(optionsAndAccount, cancellation)
          .then(function (blob) { return blob }, function (error) {
            if (error.type === nsciExportApi.errorTypes.REQUEST_CANCELLED) return $q.reject(null)
            return $q.reject(getExportErrorMessage(error))
          })
      }

      function getExportErrorMessage(error) {
        const errorTypes = nsciExportApi.errorTypes

        switch (error.type) {
          case errorTypes.NO_DATA_AVAILABLE:
            return 'There was no data return for your parameters.'

          case errorTypes.RESPONSE_ERROR:
            return 'Export failed due to a back end error. ' +
              'Please contact the Client Support Desk at ' +
              'clientsupportdesk@pressganey.com to report this error.'

          default:
            throw new Error('Can\'t get message for error type: ' + error.type)
        }
      }

      function isEmpty(items) {
        return items.$resolved !== false && !items.length
      }
    }
  ]
})
