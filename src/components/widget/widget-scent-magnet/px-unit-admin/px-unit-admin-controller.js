angular.module('pxUnitAdminModule.controller', [
    'userProfileModule',
    'pxUnitAdminApi',
  ]).controller('PxUnitAdminController', [
    '_',
    '$scope',
    '$state',
    '$uibModal',
    '$q',
    '$sessionStorage',
    'pxUnitAdminApi',
    'accountSelectService',
    function (
      _,
      $scope,
      $state,
      $uibModal,
      $q,
      $sessionStorage,
      pxUnitAdminApi,
      accountSelectService
    ) {

      $scope.isAdmin = $sessionStorage.userProfile.isAdmin;

      var objForHierarchy = {
        "clientId": $sessionStorage.userProfile.parentClientId
      };
      pxUnitAdminApi.hierarchyquery(objForHierarchy).$promise.then(successCallback, errorCallback);

      $scope.buttonDisabled = true;

      $scope.parentClientId = $sessionStorage.userProfile.parentClientId;
      $scope.parentClientName = $sessionStorage.userProfile.parentClientName;

      $scope.updateHierarchy = function(checked, serviceLineId, clientId, siteId, method) {
        if ($scope.buttonDisabled == true) {
          $scope.buttonDisabled = false;
        }
        var anyChecked = 0;
        var anyUnchecked = 0;
        var action = checked;
        for ( var i = 0; i < $scope.units.response.services.length; i++) {
          if ($scope.units.response.services[i].serviceLineID == serviceLineId) {
            for ( var j = 0; j < $scope.units.response.services[i].serviceClients.length; j++) {
              if ($scope.units.response.services[i].serviceClients[j].clientID == clientId) {
                for ( var k = 0; k < $scope.units.response.services[i].serviceClients[j].sites.length; k++) {
                  if ($scope.units.response.services[i].serviceClients[j].sites[k].cssID == siteId) {
                    for ( var m = 0; m < $scope.units.response.services[i].serviceClients[j].sites[k].units.length; m++) {
                      if (method == 1) {
                        $scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded = action;
                      }
                      else if (method == 2) {
                        if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded != true && $scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID != -1) {
                          action = false;
                          anyUnchecked = 1;
                        }
                        else if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded == true && $scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID != -1) {
                          anyChecked = 1;
                        }
                      }
                    }
                    if (method == 2) {
                      if (anyChecked == 1 && anyUnchecked == 1) {
                        $scope.units.response.services[i].serviceClients[j].sites[k].indeterminate = true;
                        updateIndeterminate(siteId, true);
                    }
                      else {
                        $scope.units.response.services[i].serviceClients[j].sites[k].indeterminate = false;
                        updateIndeterminate(siteId, false);
                    }
                      $scope.units.response.services[i].serviceClients[j].sites[k].checked = action;
                    }
                  }
                }
              }
            }
          }
        }
      };

      function refreshHierarchy() {
        if ($scope.units != null) {
          var anyUnchecked = 0;
          var anyChecked = 0;
          var action = true;
          var siteIncluded = true;
          for (var i = 0; i < $scope.units.response.services.length; i++) {
            for (var j = 0; j < $scope.units.response.services[i].serviceClients.length; j++) {
              for (var k = 0; k < $scope.units.response.services[i].serviceClients[j].sites.length; k++) {
                anyUnchecked = 0;
                anyChecked = 0;
                action = true;
                siteIncluded = true;
                $scope.units.response.services[i].serviceClients[j].sites[k].count = 0;
                for (var m = 0; m < $scope.units.response.services[i].serviceClients[j].sites[k].units.length; m++) {
                  if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID != -1) {
                    $scope.units.response.services[i].serviceClients[j].sites[k].count += 1;
                  }
                  else {
                    if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded == false) {
                      siteIncluded = false;
                    }
                  }
                  if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded == false && $scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID != -1) {
                    action = false;
                    anyUnchecked = 1;
                  }
                  else if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded == true && $scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID != -1) {
                    anyChecked = 1;
                  }
                }
                var siteId = $scope.units.response.services[i].serviceClients[j].sites[k].cssID;
                if (anyUnchecked == 1 && anyChecked == 1) {
                  $scope.units.response.services[i].serviceClients[j].sites[k].indeterminate = true;
                  updateIndeterminate(siteId, true);
                }
                else {
                  $scope.units.response.services[i].serviceClients[j].sites[k].indeterminate = false;
                  updateIndeterminate(siteId, false);
                  $scope.units.response.services[i].serviceClients[j].sites[k].checked = action;
                  $scope.units.response.services[i].serviceClients[j].sites[k].checked = siteIncluded;
                }
              }
            }
          }
        }
      };
      
      function getSelections () {
        if ($scope.units != null) {
          for (var i = 0; i < $scope.units.response.services.length; i++) {
            for (var j = 0; j < $scope.units.response.services[i].serviceClients.length; j++) {
              for (var k = 0; k < $scope.units.response.services[i].serviceClients[j].sites.length; k++) {
                var siteAction = false;
                if ($scope.units.response.services[i].serviceClients[j].sites[k].checked == true) {
                  siteAction = true
                }
                else {
                  siteAction = false;
                }
                for (var m = 0; m < $scope.units.response.services[i].serviceClients[j].sites[k].units.length; m++) {
                  var unit =  $scope.units.response.services[i].serviceClients[j].sites[k].units[m];
                  if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].unitID == -1) {
                    unit.isIncluded = siteAction;
                    $scope.selectedUnits.push(unit);
                  }
                  if ($scope.units.response.services[i].serviceClients[j].sites[k].units[m].isIncluded != $scope.unitsBackup.services[i].serviceClients[j].sites[k].units[m].isIncluded )
                  {
                    $scope.selectedUnits.push(unit);
                  }
                }
              }
            }
          }
        }
        return $scope.selectedUnits;
      }

      $scope.foldHierarchy = function (action) {
        for (var i = 0; i < $scope.units.response.services.length; i++) {
          $scope.units.response.services[i].show = action;
          for (var j = 0; j < $scope.units.response.services[i].serviceClients.length; j++) {
            $scope.units.response.services[i].serviceClients[j].show = action;
            for (var k = 0; k < $scope.units.response.services[i].serviceClients[j].sites.length; k++) {
              $scope.units.response.services[i].serviceClients[j].sites[k].show = action;
            }
          }
        }
      }

      function updateIndeterminate (site, check) {
          var htmlId = "check" + site;
          var result = document.getElementById(htmlId);
          if (result != null && site != null) {
            result.indeterminate = check;
          }
      }

      $scope.callHierarchy = function() {
        refreshHierarchy();
      }

      angular.element(window).ready(function() {
        refreshHierarchy();
      })

      $scope.confirmButton = function () {
        const modalInstance = $uibModal.open({
          templateUrl: '/components/widget/widget-scent-magnet/px-unit-admin/dialog/px-unit-dialog-confirm.html',
          backdrop: 'static',
          controller: ['$scope', '$uibModalInstance', function ($scope, $uibModalInstance) {
            $scope.cancel = function () {
              $uibModalInstance.dismiss('cancel');
            };
            $scope.confirm = function () {
                $uibModalInstance.close();
                confirmSubmission();
            };
          }]
        });
      }

      $scope.cancelButton = function () {
        if ($scope.buttonDisabled == true) {
          $sessionStorage.userProfile.pxUnitHierarchy = angular.copy($scope.unitsBackup);
          $state.go('staticBoard', { 'dashboardTypeId': 2 })
          cancelSubmission();
        }
        else {
          const modalInstance = $uibModal.open({
            templateUrl: '/components/widget/widget-scent-magnet/px-unit-admin/dialog/px-unit-dialog-cancel.html',
            backdrop: 'static',
            controller: ['$scope', '$uibModalInstance', function ($scope, $uibModalInstance) {
              $scope.cancel = function () {
                $uibModalInstance.dismiss('cancel');
              };
              $scope.confirm = function () {
                $uibModalInstance.close();
                cancelSubmission();
              };
            }]
          });
        }
      }

      function confirmSubmission() {
        $scope.selectedUnits = [];
        var units = getSelections();
        var result = {
          'ClientId' : $scope.parentClientId,
          'Units' : units
        }
        pxUnitAdminApi.pxunitadminquery(result).$promise.then(successCallbackAdmin, errorCallbackAdmin);
      }

      function cancelSubmission() {
        $state.go('staticBoard', { 'dashboardTypeId': 2 })
      }

      window.addEventListener("load", function () {
        refreshHierarchy();
      }, false);

      window.onload = function() {
        refreshHierarchy();
      }

      function successCallbackAdmin (data) {
        accountSelectService.updateSession($sessionStorage.userProfile.accountId);
      }

      function errorCallbackAdmin (err) {
        //err;
      }

      function successCallback (data) {
        $sessionStorage.userProfile.pxUnitHierarchy = data;
        $scope.units = data;
        $scope.unitsBackup = angular.copy($scope.units.response);
        $scope.loaded = true;
        refreshHierarchy();
      }

      function errorCallback (err) {
        //err;
      }
    }
  ])
  