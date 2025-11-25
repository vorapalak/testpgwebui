angular.module('export.engagement.form.component', [
  'export.shared',
  'userProfileModule',
  'utilityModule',
  'engagementBenchmarkApi',
  'engagementCategoryApi',
  'engagementUnitsApi',
  'engagementExportApi'
])

.component('engagementForm', {
  templateUrl: 'components/export/engagement/form/engagement-form.component.html',
  scope: {
    'isExport': '@'
  },
  controller: [
    '$scope',
    '$stateParams',
    '$window',
    '_',
    'userProfileService',
    'engagementBenchmarkApi',
    'engagementCategoryApi',
    'engagementUnitsApi',
    '$uibModal',
    '$q',
    'globalMessagesService',
    'engagementExportApi',
    '$scope',
    'nurserolesservice',
    'unitSearchService', 
  
    function EngagementFormController (
      $scope,
      $stateParams,
      $window,
      _,
      userProfile,
      benchmarkApi,
      categoryApi,
      unitsApi,
      $uibModal,
      $q,
      globalMessagesService,
      engagementExportApi,
      scope,
      nurserolesservice,
      unitSearchService
    ) {
      const self = this
      const nurseHierarchyTypeKey = 2
      var ready = true
      self.scope = scope
      self.nsEngHierarchyTypeKey = 0
      self.benchmarks = null
      self.category = null
      self.allunits = null
      self.units = null
      self.numbers
      self.selectedBenchmark = null
      self.selectedNumber = null

      self.$onInit = onInit
      self.cancel = cancel
      self.submit = submit
      self.isReady = isReady
      self.getSelectedOptions = getSelectedOptions
      self.getSelectedValues = getSelectedValues
      self.createExport = createExport
      self.getExportErrorMessage = getExportErrorMessage
      self.isEmpty = isEmpty
      self.allSortedunits = null
      self.showRolesDropdown = showRolesDropdown


      $scope.$on('magnet-role-selection-changed', function (event, nurserolesservice) {
          updateUnits();
      }); 

      function updateUnits() {
        self.units = [];

        if (self.allunits.length > 0 && self.allunits != undefined && nurserolesservice.nurseRoleSelected != undefined) {
          angular.forEach(self.allunits, function (value) {
            if (nurserolesservice.nurseRoleSelected.roleId === 1) {
              if (value.roleId.indexOf(2) !== -1 || value.roleId.indexOf(3) !== -1) {
                self.units.push(value);
              }
            }
            else if (value.roleId.indexOf(nurserolesservice.nurseRoleSelected.roleId) !== -1) {
              self.units.push(value);
            }
          })
          self.units = unitSearchService.sortByNaturally(self.units, function (unit) { return unit.label.toLowerCase() }); //sort the array naturally
        }
      }
      
      function onInit () {
        self.numbers = [{label: 1}, {label: 2}, {label: 3}, {label: 4}]
        self.category = categoryApi.query()
        self.benchmarks = benchmarkApi.query({clientId: userProfile.clientId})
        self.benchmarks.$promise.then(selectDefaultBenchmark)
        self.selectedNumber = self.numbers[0]
        self.nsEngHierarchyTypeKey = $stateParams.hierarchyTypeKey
        self.allunits = unitsApi.query({clientId: userProfile.clientId})
        self.allunits.$promise.then(updateUnits);
      }

      // Logic to show or hide roles dropdown
      function showRolesDropdown() {
        if (self.nsEngHierarchyTypeKey === nurseHierarchyTypeKey) {
            return false;
        }

        return true;
      }

      function cancel () {
        $window.history.back()
      }

      function selectDefaultBenchmark (benchmarks) {
        var currentYear = moment().format('YYYY')
        var startYear = moment().format('YYYY')
        var exists = false
        var quarters = ['Oct', 'Jul', 'Apr', 'Jan']
        var selectedBenchmark = null

        while (currentYear > (startYear - 5) && !exists) {
          for (var index = 0; index < quarters.length; index++) {
            var benchmarkName = 'Nat\'l Nursing Excellence ' + quarters[index] + ' Avg ' + currentYear
            selectedBenchmark = _.findWhere(benchmarks, { label: benchmarkName })
            if (selectedBenchmark != null) {
              exists = true
              break
            }
          }

          currentYear--
        }

        self.selectedBenchmark = (selectedBenchmark == null ? benchmarks[0] : selectedBenchmark)
      }
      function isReady () {
        return ready &&
         self.units.$resolved !== false &&
         self.category.$resolved !== false &&
         self.benchmarks.$resolved !== false
      }

      function submit () {
        if (scope.form.$invalid) return

        ready = false

        const modal = $uibModal.open({
          backdrop: 'static',
          component: 'engagementDialog'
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

      function getSelectedValues () {
        return {
          normId: self.selectedBenchmark.id,
          unitIds: getSelectedOptions(self.units),
          categories: getSelectedOptions(self.category),
          numberOfUnits: self.selectedNumber.label,
          roleId:nurserolesservice.nurseRoleSelected.roleId         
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
        return engagementExportApi.createExport(optionsAndAccount, cancellation)
         .then(function (blob) { return blob }, function (error) {
           if (error.type === engagementExportApi.errorTypes.REQUEST_CANCELLED) return $q.reject(null)
           return $q.reject(getExportErrorMessage(error))
         })
      }

      function getExportErrorMessage (error) {
        const errorTypes = engagementExportApi.errorTypes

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
