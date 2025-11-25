'use strict'

angular.module('fieldDateTypeRadio.controller.module', [
    'pxExportForm.helper',
    'export.shared',
])
    .controller('fieldDateTypeRadioController', [
        '$scope',
        'pxExportFormHelper',
        'pxRadialScentService',
        function ($scope, helper, pxRadialScentService) {
            var vm = this;

            this.$onInit = function() {
                vm.api = {};
                vm.api.applyLabels = applyLabels;
            };
            applyLabels(0);

            // Default Radio button selection
            $scope.dateTypeSelected = 'recDate';
            pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected = $scope.dateTypeSelected;

            $scope.DateTypeChanged = function(dateType)
            {
              SetFullDateLabel(dateType);
              vm.onChange({selected: dateType});
            }

            $scope.$on('px-radial-scent-reset', function () {
                var dateType = angular.copy(pxRadialScentService.prevDateType);
                $scope.dateTypeSelected = dateType;
            })

            function applyLabels(){
                var labels = pxRadialScentService.getDateTypes();
                vm.recDateLabel = labels[0].label;
                vm.disDateLabel = labels[1].label;

                SetFullDateLabel(pxRadialScentService.pxRadialScentWidgetObjectPrepared.dateTypeSelected)
            }

            function SetFullDateLabel(dateTypeSelected) {
              pxRadialScentService.pxRadialScentWidgetObjectPrepared.fullDateLabel = vm.recDateLabel
              if (dateTypeSelected === 'disDate')
                pxRadialScentService.pxRadialScentWidgetObjectPrepared.fullDateLabel = vm.disDateLabel;
            }
        }])
