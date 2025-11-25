'use strict';

var accountSelectModule = angular.module('accountSelectModule', ['ngIdle']);

accountSelectModule.controller('AccountSelectController', [
  '$uibModalInstance',
  'globalMessagesService',
  '$sessionStorage',
  function (  
              $uibModalInstance,
              gmService,
              $sessionStorage
            ) {
    
    var asVm = this;
    asVm.accountSearch = '';
    asVm.accountList = $sessionStorage.accounts;
    asVm.cancelDisabled = $sessionStorage.accountSelected === undefined;

    asVm.okCta = function () {
      if (asVm.accountSelected) {
        // pass selection to modal trigger page
        if (typeof $sessionStorage.accountSelected === 'undefined') {
          $sessionStorage.showUserAdmin = typeof $sessionStorage.showUserAdmin === 'undefined' ? true : $sessionStorage.showUserAdmin;
        }
        else {
          $sessionStorage.showUserAdmin = typeof $sessionStorage.showUserAdmin === 'undefined' ? false : $sessionStorage.showUserAdmin;
        }

        console.log('selected account', asVm.accountSelected);
        $uibModalInstance.close(asVm.accountSelected);
      } else {
        gmService.addMessage("Please select an account to continue.", 'error');
      }
    };

    asVm.search = function (account) {
      var search = asVm.accountSearch.toLowerCase();
      var name = asVm.displayName(account).toLowerCase();
      return name.indexOf(search) != -1;
    };

    asVm.displayName = function (account) {
      return account.accountName + ' (' + account.clientId + ')';
    };

    asVm.cancel = function () {
      $uibModalInstance.dismiss('canceled');
    };

    asVm.orderBySystemAccount = function (account) {
      return account.isSystemAccount ? 0 : 1;
    };

    asVm.orderByAffinityAccount = function (account) {
      return account.isAffinityAccount ? 0 : 1;
    };

  }
]);
