/* global URL */

angular.module('export.ndnqi.form.component', [
  'export.shared',
  'userProfileModule',
  'utilityModule',
  'ndnqiUnitTypesApi',
  'ndnqiBenchmarkApi',
  'ndnqiMetricApi',
  'ndnqiCategoryApi',
  'ndnqiExportApi'
])

.component('ndnqiForm', {
  templateUrl: 'components/export/ndnqi/form/ndnqi-form.component.html',
  controller: [
    '$scope',
    '$window',
    '_',
    'userProfileService',
    'ndnqiUnitTypesApi',
    'ndnqiBenchmarkApi',
    'ndnqiMetricApi',
    'ndnqiCategoryApi',
    '$uibModal',
    '$q',
    'globalMessagesService',
    'ndnqiExportApi',
    '$scope',
    function NdnqiFormController (
      $scope,
      $window,
      _,
      userProfile,
      unitTypesApi,
      benchmarkApi,
      metricApi,
      categoryApi,
      $uibModal,
      $q,
      globalMessagesService,
      ndnqiExportApi,
      scope
    ) {
      const self = this
      var ready = true
      self.scope = scope
      self.unitTypes = null
      self.units = null
      self.numbers = null
      self.benchmarks = null
      self.metrics = null
      self.selectedMetric = null
      self.selectedBenchmark = null
      self.selectedNumber = null
      self.subscales = null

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

      function onInit () {
        self.unitTypes = unitTypesApi.query({clientId: userProfile.clientId})
        self.units = []
        self.subscales = []
        self.numbers = [{label: 1}, {label: 2}, {label: 3}, {label: 4}]
        self.metrics = metricApi.query()
        self.benchmarks = benchmarkApi.query()
        categoryApi.query().$promise.then(function prepExtractSubscales (response) {
          self.subscales = extractSubscales(response)
        })
        self.metrics.$promise.then(selectDefaultMetric)
        self.benchmarks.$promise.then(selectDefaultBenchmark)
        self.selectedNumber = self.numbers[0]
      }

      function unitTypesChanged (selectedUnitTypes) {
        self.units = getUnits(selectedUnitTypes)
      }

      function cancel () {
        $window.history.back()
      }

      function selectDefaultBenchmark (benchmarks) {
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

      function selectDefaultMetric (metrics) {
        self.selectedMetric = metrics[0].id
      }

      function isReady () {
        return ready &&
         self.unitTypes.$resolved !== false &&
         self.category.$resolved !== false
      }

      function submit () {
        if (scope.form.$invalid) return

        ready = false

        const modal = $uibModal.open({
          backdrop: 'static',
          component: 'ndnqiDialog'
        })

        const cancellation = $q.defer()

        modal.result.then(function () {
          cancellation.resolve()
        })

        const options = getSelectedValues()

        createExport(options, cancellation.promise)
        .then(function (blob) {
          if ($window.navigator && $window.navigator.msSaveOrOpenBlob) {
            $window.navigator.msSaveOrOpenBlob(blob, 'NurseSatisfaction.pdf')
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

      function getUnits (unitTypes) {
        const copy = nArity(1, angular.copy)
        const units = unitTypes.reduce(function (units, unitType) {
          const unitsClone = unitType.units.map(copy)
          return units.concat(unitsClone)
        }, [])

        return _.sortBy(units, function (unit) { return unit.label.toLowerCase() })
      }

      function extractSubscales (categories) {
        var subscales = []
        categories.forEach(function (category) {
          category.subscales.forEach(function (subscale) {
            subscales.push({ id: subscale.subscaleMeasureId, label: subscale.name })
          })
        })
        return _.sortBy(subscales, function (subscale) { return subscale.label.toLowerCase() })
      }

      function nArity (arity, fn) {
        return function () {
          return fn.apply(null, Array.prototype.slice.call(arguments, 0, arity))
        }
      }

      function getSelectedValues () {
        return {
          benchmarkId: self.selectedBenchmark.id,
          unitIds: getSelectedOptions(self.units),
          unitTypeIds: getSelectedOptions(self.unitTypes),
          metric: self.selectedMetric,
          categories: getSelectedOptions(self.subscales),
          numberOfUnits: self.selectedNumber.label
        }
      }

      function getSelectedOptions (collection) {
        return collection.map(function (obj) {
          if (obj.selected) {
            return obj.id
          }
        }).filter(function (item) {
          return Boolean(item)
        })
      }

      function createExport (options, cancellation) {
        const optionsAndAccount = angular.extend({}, options, {
          clientId: userProfile.clientId
        })

        return ndnqiExportApi.createExport(optionsAndAccount, cancellation)
        .then(function (blob) { return blob }, function (error) {
          if (error.type === ndnqiExportApi.errorTypes.REQUEST_CANCELLED) return $q.reject(null)
          return $q.reject(getExportErrorMessage(error))
        })
      }

      function getExportErrorMessage (error) {
        const errorTypes = ndnqiExportApi.errorTypes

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

      function isEmpty (items) {
        return items.$resolved !== false && !items.length
      }
    }
  ]
})
