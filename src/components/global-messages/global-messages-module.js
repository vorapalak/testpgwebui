'use strict';

var globalMessagesModule = angular.module('globalMessagesModule', []);

globalMessagesModule.directive('globalMessages', [function(){

  return {
    restrict: 'A',
    templateUrl: './components/global-messages/global-messages.html',
    controller: 'GlobalMessagesController',
    controllerAs: 'msgVm'
  }

}]);