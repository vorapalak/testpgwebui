angular.module('pxExportForm.controller', [
  'export.shared',
  'pxExportForm.helper',
  'ivh.treeview',
  'utilityModule.arrays',
  'userProfileModule',
  'breakout.service.module'
]).controller('PxExportFormController', [
  '_',
  '$scope',
  '$window',
  'ivhTreeviewMgr',
  'pxExportFormHelper',
  'breakoutService',
  '$uibModal',
  '$q',
  'globalMessagesService',
  '$sessionStorage',
  'timeFrameUtility',
  function (
    _,
    $scope,
    $window,
    ivhTreeviewMgr,
    helper,
    breakoutService,
    $uibModal,
    $q,
    globalMessagesService,
    $sessionStorage,
    timeFrameUtility
  ) {
    var self = this
    var ready = true

    self.services = helper.getServices()
    self.breakoutType = ''
    self.units = []
    self.numbers = []
    self.categories = []
    self.questions = []
    self.allQuestions = []
    self.peergroups = []
    self.numbers = [{ label: 1 }, { label: 2 }, { label: 3 }, { label: 4 }]
    self.selectedNumber = []
    self.selectedService = self.services[0]
    self.selectedPeergroup = null
    self.timeframe = helper.getPxCustomTimeframe()
    self.selectedTimeframeStart = null
    self.selectedTimeframeEnd = null
    self.successfulPdfGeneration = false
    self.selectedNumber = self.numbers[0]
    self.selectedDateType = null
    self.dateTypes = helper.getSelectedDateType()
    self.dateTypes.$promise.then(selectDefaultDateType)

    var numberOfQuarters = 9;
    self.timeframe.$promise
      .then(selectDefaultTimeframeEnd)
      .then(selectDefaultTimeframeStart)

    function selectDefaultTimeframeStart() {
      var yearQuarter = timeFrameUtility.getCorrespondingYearQuarterStart(self.selectedTimeframeEnd.quarter, self.selectedTimeframeEnd.year, numberOfQuarters);

      self.selectedTimeframeStart = {
        year: yearQuarter.year,
        quarter: yearQuarter.quarter
      }
    }

    function selectDefaultTimeframeEnd(timeframe) {
      var endtTimeframe = _.first(timeframe)

      self.selectedTimeframeEnd = {
        year: endtTimeframe.year,
        quarter: endtTimeframe.quarters[endtTimeframe.quarters.length - 1].id
      }
    }

    function selectDefaultDateType(dateTypes) {
      self.selectedDateType = dateTypes[0].id
    }

    $scope.$watch(function () {
      return self.selectedService
    }, function (service) {
      self.categories = helper.getCategories(service);
      self.breakoutType = helper.getDefaultBreakdownTypeForService(service);
      self.units = helper.getUnitsByServiceBreakout(service, self.breakoutType);

      breakoutService.defaultBreakoutType = self.breakoutType;

      var selectedService = _.find($sessionStorage.userProfile.services, function (item) { return item.serviceId === service.id });
      $scope.$broadcast('service-selection-changed', self.breakoutType, selectedService);
      var updatedLabels = [
        { id: 0, label: selectedService.receivedDateLabel },
        { id: 1, label: selectedService.dischargeDateLabel }
      ];

      self.dateTypes = updatedLabels;
      self.peergroups = helper.getPeergroups(service, selectedService.sites, $sessionStorage.userProfile.accountId);
    })

    $scope.$on('breakout-type-selection-changed', function (event, breakoutType) {
      var breakoutTypeLabel = breakoutService.getBreakoutTypeLabelForId(breakoutType);
      self.breakoutType = breakoutTypeLabel;
      self.units = helper.getUnitsByServiceBreakout(self.selectedService, breakoutTypeLabel)
    })

    $scope.$watch(function () {
      return self.categories
    }, function (categories) {
      const questions = helper.getQuestions(categories)
      const filtered = helper.removeDuplicateQuestions(questions)
      self.allQuestions = questions
      self.questions = filtered
    }, true)

    $scope.$watchCollection(function () {
      return self.questions
    }, function (questions, oldQuestions) {
      helper.unselectQuestions(self.questions, oldQuestions)
    }, true)

    $scope.$watchCollection(function () {
      return self.peergroups
    }, function (peergroups) {
      var defaultPeergroup = peergroups.filter(function (pg) {
        return pg.isDefault === true
      })[0]
      self.selectedPeergroup = defaultPeergroup
    })

    self.isEmpty = function (items) {
      return items.$resolved !== false && !items.length
    }

    self.ready = function () {
      return ready &&
        self.units.$resolved !== false &&
        self.categories.$resolved !== false &&
        self.peergroups.$resolved !== false &&
        self.timeframe.$resolved !== false
    }

    self.cancel = function () {
      $window.history.back()
    }

    self.submit = function () {
      if ($scope.form.$invalid) return

      ready = false

      const modal = $uibModal.open({
        backdrop: 'static',
        component: 'pxDialog'
      })

      const cancellation = $q.defer()

      modal.result.then(function () {
        cancellation.resolve()
      })

      const options = getSelectedValues()

      helper.createExport(options, cancellation.promise)
        .then(function (blob) {
          if ($window.navigator && $window.navigator.msSaveOrOpenBlob) {
            $window.navigator.msSaveOrOpenBlob(blob, 'PatientExperienceExport.pdf')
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
          $scope.form.$setPristine(true)
          ready = true
        })
    }

    function getSelectedValues() {
      return {
        serviceId: self.selectedService.id,
        units: helper.getSelectedUnits(self.units),
        questionIds: helper.getAllSelectedQuestionFromFilteredIds(self.allQuestions, self.questions),
        categories: helper.getCategoriesWithQuestionsSelected(self.categories),
        peergroupId: self.selectedPeergroup.id,
        timeframeStartYear: self.selectedTimeframeStart.year,
        timeframeStartQuarterId: self.selectedTimeframeStart.quarter,
        timeframeEndYear: self.selectedTimeframeEnd.year,
        timeframeEndQuarterId: self.selectedTimeframeEnd.quarter,
        numberOfUnits: self.selectedNumber.label,
        surveyDateKeyType: self.selectedDateType,
        breakdownType: self.breakoutType
      }
    }
  }
])
