'use strict'

angular.module('wizardFooterModule.controller', ['wizardFooterModule.service'])
  .controller('wizardFooterController', [
    '$rootScope',
    '$scope',
    '$uibModal',
    'wizardFooterService',
    'wizardContainerService',
    'widgetSaveService',
    'wizardSurveyItemTrendService',
    'wizardSurveyItemComparisonService',
    'wizardScorecardTitleService',
    'wizardBreakoutComparisonService',
    'wizardSummaryDataTableService',
    'wizardsGreatestIncreasesDecreasesService',
    'widgetService',
    function (
      $rootScope,
      $scope,
      $uibModal,
      wizardFooterService,
      wizardContainerService,
      widgetSaveService,
      wizardSurveyItemTrendService,
      wizardSurveyItemComparisonService,
      wizardScorecardTitleService,
      wizardBreakoutComparisonService,
      wizardSummaryDataTableService,
      wizardsGreatestIncreasesDecreasesService,
      widgetService
    ) {
      var wFooterVm = this

      // which wizard is active
      var currentWizard = setCurrentWizard(wizardContainerService.activeWizard.current.id)

      wFooterVm.nextCta = function () {
        currentWizard.next()
      }

      wFooterVm.previousCta = function () {
        currentWizard.previous()
      }

      wFooterVm.nextShow = wizardFooterService.nextShow
      wFooterVm.createShow = wizardFooterService.createShow
      wFooterVm.wizardFooterService = wizardFooterService

      determineSaveOrEditWidget()
      // Determine which button to show
      function determineSaveOrEditWidget() {
        // Is it the last step of the wizard
        if (wFooterVm.last) {
          // Show Create Button (for NEW WIDGET)
          if (wizardContainerService.newWidget) {
            wFooterVm.create = true
            wFooterVm.update = false

            // Show Update Button (for EDIT WIDGET)
          } else {
            wFooterVm.create = false
            wFooterVm.update = true
          }
        }
      }

      $scope.$watch('wFooterVm.wizardFooterService', function (newValue) {
        wFooterVm.nextShow = wizardFooterService.nextShow
        wFooterVm.createShow = wizardFooterService.createShow
      }, true)

      // Enable Cancel button if cancelConfirm == true
      if (wFooterVm.cancelConfirm === 'true') {
        wFooterVm.cancelConfirmCta = function () {
          cancelModalOpen()
        }
      }

      if (wFooterVm.cancel === 'true') {
        wFooterVm.cancelCta = function () {
          cancelAndResetWizard()
        }
      }

      wFooterVm.createCta = function () {
        $rootScope.showSurveyChartDemo = true

        widgetSaveService.callSaveWidgetApi()

        cancelAndResetWizard()
      }

      wFooterVm.updateCta = function () {
        widgetSaveService.callUpdateWidgetApi()
        cancelAndResetWizard()
        window.scrollTo(0, widgetService.editScrollY)
      }

      function cancelAndResetWizard() {
        // Clear all services

        wizardContainerService.show = false
        window.scrollTo(0, widgetService.editScrollY)
      }

      function cancelModalOpen(size) {
        // Create Cancel Wizard Modal Instance and open it;
        var modalInstance = $uibModal.open({
          animation: true,
          templateUrl: './components/widget-create/wizards/wizard-cancel-confirm/wizard-cancel-confirm.html',
          controller: 'WizardCancelConfirmController',
          controllerAs: 'wccVm'
        })

        modalInstance.result
          // When modal okayed, do this
          .then(function () {
            cancelAndResetWizard()

            // when modal canceled, or closed
          }, function () {
            console.log('Modal dismissed at: ' + new Date())
          })
      }

      function setCurrentWizard(wizardIdInput) {
        var currWizard

        if (wizardIdInput === 1) {
          currWizard = wizardSurveyItemTrendService
        } else if (wizardIdInput === 2) {
          currWizard = wizardSurveyItemComparisonService
        } else if (wizardIdInput === 3) {
          currWizard = wizardScorecardTitleService
        } else if (wizardIdInput === 4) {
          currWizard = wizardBreakoutComparisonService
        } else if (wizardIdInput === 5) {
          currWizard = wizardSummaryDataTableService
        } else if (wizardIdInput === 14) {
          currWizard = wizardsGreatestIncreasesDecreasesService
        } else {
          console.log('setCurrentWizard --- ERROR, Could not set CurrentWizard Service model')
        }

        return currWizard
      }
    }])
