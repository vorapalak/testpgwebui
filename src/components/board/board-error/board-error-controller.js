'use strict';

boardModule.controller('BoardErrorController', [
    '$sessionStorage',
    'userProfileService',
    'apiFactory',
    '$state',
    '$scope',
    'globalMessagesService',
    function (
        $sessionStorage,
        userProfileService,
        apiFactory,
        $state,
        $scope,
        gmService) {
        var hVm = this;

        $scope.logoutCta = function () {
            apiFactory.logout()
                .$promise.then(function (response) {
                    console.log('Logout Success', response);
                    hVm.clearSessionAndTransferRequest();
                }, function (error) {
                    gmService.addMessage("An error occured while logging out.", 'error');
                    console.log('Logout Error', error);
                    hVm.clearSessionAndTransferRequest();
                });
        };

        hVm.clearSessionAndTransferRequest = function () {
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
    }
])