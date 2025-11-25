'use strict';

var headerModule = angular.module('headerModule', []);

headerModule.directive('headerFeature', [function () {
  return {
    templateUrl: './components/header/header.html',
    controller: 'HeaderController',
    controllerAs: 'hVm'
  };
}]);


headerModule.controller('HeaderController', [
  '$scope',
  '$sessionStorage',
  '$window',
  'userProfileService',
  '$state',
  'accountSelectService',
  'apiFactory',
  'userManagementApi',
  'globalMessagesService',
  'ENV',
  function ($scope, $sessionStorage, $window, userProfileService, $state, accountSelectService, apiFactory, userManagementApi, gmService, ENV) {
    var hVm = this;

    // Getting and Setting Accounts
    hVm.accountList = $sessionStorage.accounts;
    hVm.accountSelected = $sessionStorage.accountSelected;
    hVm.PendoLogging = ENV.PendoLogging;

    $scope.isAdmin = $sessionStorage.userProfile.isAdmin;
    $scope.showUserAdmin = $sessionStorage.showUserAdmin;

    PendoInitialize();

    $scope.$watch(function () {
      return $sessionStorage.accountSelected;
    }, function (newValue) {
      hVm.accountSelected = newValue;
    });

    // Displaying user name
    hVm.username = $sessionStorage.userProfile.firstName + ' ' + $sessionStorage.userProfile.lastName;

    hVm.openAccountSelectModal = function () {
      accountSelectService.openModal()
        .then(accountSelectService.switchAccount)
        .finally(function(){
          if ((typeof pendo) !== 'undefined') {
            pendo.updateOptions({
              account: {
                  id: $sessionStorage.accountSelected.clientId,
                  name: $sessionStorage.accountSelected.accountName,
              },
            });
          }
        });
    };

    hVm.pxUnitAdmin = function() {
      $state.go('px-admin');
    }

    hVm.pxUserManagement = function() {
      var objForUserManagement = {
        'userGroupId' : $sessionStorage.accountSelected.accountId,
        'userName' : $sessionStorage.userProfile.userName,
        'userId' : $sessionStorage.userProfile.userId,
        'appId' : 1,
        'redirectUrl' : "/admin/users",
        'applicationSSOUrl' : "",
      }

      userManagementApi.userManagementquery(objForUserManagement).$promise.then(successCallback, errorCallback);
    }

    function successCallback (data) {
      $window.open(data.response, '_blank', 'width=1200, height=1100');
    }

    function errorCallback () {
      //err
    }


    hVm.logoutCta = function () {
      apiFactory.logout()
        .$promise.then(function(response){
          console.log('Logout Success', response); 
          hVm.clearSessionAndTransferRequest();         
        }, function(error){
          gmService.addMessage("An error occured while logging out.", 'error');
          console.log('Logout Error', error);
          hVm.clearSessionAndTransferRequest();
        });      
    };

    hVm.clearSessionAndTransferRequest = function() {
      //is IpAdmin login?
      if (typeof $sessionStorage.isIpAdminLogin !== 'undefined' && $sessionStorage.isIpAdminLogin === true) {
        userProfileService.clearAllSessionStorage();
        $state.go('logout');
      }
      //regular login
      else {
        userProfileService.clearAllSessionStorage();
        $state.go('login');
      }
    }

    function PendoInitialize() {
      pendo.initialize({
        visitor: {
          id:           $sessionStorage.userProfile.userName   // Required if user is logged in

          // You can add any additional visitor level key-values here,
          // as long as it's not one of the above reserved names.
        },

        account: {
          id:           $sessionStorage.accountSelected.clientId, // Highly recommended
          name:         $sessionStorage.accountSelected.accountName // Optional

          // You can add any additional account level key-values here,
          // as long as it's not one of the above reserved names.
        }
      });
    }

  }
]);
