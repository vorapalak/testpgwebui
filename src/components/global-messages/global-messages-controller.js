'use strict';

globalMessagesModule.controller('GlobalMessagesController', ['$scope', '$timeout', 'globalMessagesService', function($scope, $timeout, gmService){

  var msgVm = this;

  // Watch the GmService model and update Vm accordingly
  msgVm.messages = gmService.messages;


  msgVm.closeCta = function(index){
    msgVm.messages.splice(index, 1);
  };


}]);