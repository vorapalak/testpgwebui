'use strict'

angular.module('radialUnitsModule.component', [
  'radialUnitsApi',
  'multi-service-window.service.module',
  'nsatEngagementRadialScentModule',
])
  .component('radialUnits', {
    templateUrl: 'components/widget/chart/radial/radial-units/radial-units.html',
    bindings: {
      modalInstance: "<",
      resolve: "<"
    },
    controller: ['$scope', 'radialUnitsApi', 'multiservicewindowservice', 'nsatEngagementRadialScentService',
      function ($scope, radialUnitsApi, multiservicewindowservice, nsatEngagementRadialScentService) {
        var $ctrl = this;
        $scope.units = [];

        $ctrl.$onInit = function () {
          $ctrl.modalData = $ctrl.resolve.modalData
          getUnits()
          
          if ($ctrl.modalData.dashboard === 'px')
          {
            $ctrl.benchmarkHeaderLabel = getBenchmarkHeaderLabel();
            $ctrl.surveyItemName = getSurveyItemName();
          }
        }

        $ctrl.handleClose = function () {
          console.info("in handle close");
          $ctrl.modalInstance.close($ctrl.modalData);
        };

        $ctrl.handleDismiss = function () {
          console.info("in handle dismiss");
          $ctrl.modalInstance.dismiss("cancel");
        };

        function getBenchmarkHeaderLabel()
        {
          var multipleSelected = "Multiple Selected";
          var selectedServices = multiservicewindowservice.GetPrevServicesSelected();
          var benchmarkLabel = multipleSelected;

          var surveyItemSelected = $ctrl.modalData.surveyItem;
          if(surveyItemSelected.id != 0)
          {
            benchmarkLabel = getBenchmarkForService(surveyItemSelected.serviceId);
          }
          else
          {
            if(selectedServices.length > 0)
            {
              benchmarkLabel = selectedServices[0].benchmarkName;
              if(selectedServices.length > 1)
              {
                var keepGoing = true;
                angular.forEach(selectedServices, function(svc)
                {
                  if(keepGoing)
                  {
                    if(svc.benchmarkName != benchmarkLabel)
                    {
                      benchmarkLabel = multipleSelected;
                      keepGoing = false;
                    }
                  }
                });
              }
            }
          }
          return "Benchmark - " + benchmarkLabel.trim();
        }

        function getSurveyItemName()
        {
          var surveyName = $ctrl.modalData.surveyItem.name;
          var indexOf = surveyName.lastIndexOf('-');
          if( indexOf > 0)
            surveyName = surveyName.substring(0, indexOf - 1);

          return surveyName.trim();
        }

        function getBenchmarkForService(serviceId)
        {
          var benchmarkLabel = "";
          var selectedServices = multiservicewindowservice.GetPrevServicesSelected();
          if(selectedServices.length >= 1)
          {
            var keepGoing = true;
            angular.forEach(selectedServices, function(svc)
            {
              if(keepGoing)
              {
                if(svc.serviceId == serviceId)
                {
                  benchmarkLabel = svc.benchmarkName;
                  keepGoing = false;
                }
              }
            });
          }
          return benchmarkLabel.trim();
        }

        function getUnits () {
          if ($ctrl.modalData.dashboard === 'px') { // can be number - 7 for px or 9 for nsci
            var params = {
              'ClientId': $ctrl.modalData.clientId,
              'AccountId': $ctrl.modalData.accountId,
              'MagnetCategoryId': $ctrl.modalData.magnetCategory.id,
              'ParentClientId': $ctrl.modalData.parentClientId,
              'SurveyItemId': $ctrl.modalData.surveyItem.id,
              'IsCustomTimeFrame': $ctrl.modalData.IsCustomTimeFrame,
              'SurveyDateKeyType': $ctrl.modalData.SurveyDateKeyType,
              'ServicesSelected': multiservicewindowservice.GetPrevServicesSelected(),
            }

            if ($ctrl.modalData.IsCustomTimeFrame) {
              params['CustomStartDate'] = $ctrl.modalData.CustomStartDate
              params['CustomEndDate'] = $ctrl.modalData.CustomEndDate
            }
            radialUnitsApi.pxquery(params)
              .$promise.then(successCallback, errorCallback);
          }

          if ($ctrl.modalData.dashboard === 'nsci') { // NSCI
            var nsciParams = {
              'ClientId': $ctrl.modalData.clientId,
              'CategoryId': $ctrl.modalData.magnetCategory.id,
              'ComparisonGroupId': $ctrl.modalData.nsciBenchmark.id,
              'Metric': $ctrl.modalData.metric.name,
              'IsCustomTimeframe': $ctrl.modalData.IsCustomTimeFrame
            }

            if ($ctrl.modalData.IsCustomTimeFrame) {
              nsciParams['CustomStartDate'] = $ctrl.modalData.CustomStartDate
              nsciParams['CustomEndDate'] = $ctrl.modalData.CustomEndDate
            }
            radialUnitsApi.nsciquery(nsciParams).$promise.then(nsciSuccessCallback, errorCallback)
          }

          if ($ctrl.modalData.dashboard === 'ndnqi') { // NDNQI
            var nsatParams = {
              'CategoryId': $ctrl.modalData.magnetCategory.id,
              'ClientId': $ctrl.modalData.clientId,
              'UserId': '',
              'Metric': $ctrl.modalData.metric.name,
              'ComparisonGroupId': $ctrl.modalData.nsatBenchmark.id
            }
            radialUnitsApi.nsatQuery(nsatParams).$promise.then(ndnqiSuccessCallback, errorCallback)
          }

          if ($ctrl.modalData.dashboard === 'nsatEng') {
            var nsatEngParams = {
              'CategoryId': $ctrl.modalData.magnetCategory.id,
              'ClientId': $ctrl.modalData.clientId,
              'UserId': $ctrl.modalData.UserId,
              'NormId': $ctrl.modalData.Norm.id,
              'RoleId': nsatEngagementRadialScentService.prevRoleSelected.roleId
            }
            radialUnitsApi.nsatEngQuery(nsatEngParams).$promise.then(nsatEngSuccessCallback, errorCallback)
          }

          function nsatEngSuccessCallback (data) {
            $ctrl.units = data.response.engagementRadialUnitDetails
            $ctrl.surveyYear = data.response.surveyYear
          }

          function ndnqiSuccessCallback (data) {
            var retUnits = null;
            var retSurveyYear = null;
            data.response.nsatRadialUnitDetails.forEach(function (subscaleMeasureResponse) {
              if (subscaleMeasureResponse.measureId === $ctrl.modalData.selectedCategory) {
                retUnits = subscaleMeasureResponse.units
                retSurveyYear = subscaleMeasureResponse.surveyYear
              }
            })
            $ctrl.units = retUnits
            $ctrl.surveyYear = retSurveyYear
          }

          function nsciSuccessCallback (data) {
            $ctrl.units = data.response.units
          }

          function successCallback (data) {
            $ctrl.units = data;
          }

          function errorCallback () {}
        }
      }
    ]
  })
