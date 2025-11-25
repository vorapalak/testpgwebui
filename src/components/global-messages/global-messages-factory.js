'use strict';

globalMessagesModule.factory('globalMessagesService', ['$timeout', function($timeout){

  var gmService = {};
  var timeoutInstance;

  gmService.messages = [];

  gmService.addMessage = function(message, type, autoCloseTime){
    

    var duplicateMessageId = isMessageDuplicate(message);
    
    if(duplicateMessageId >= 0){
      console.log('duplicate message found ==============');
      removeMessage(duplicateMessageId);
    }

    addMessageToList(message, type, autoCloseTime);


  };


  function addMessageToList(message, type, autoCloseTime){

    // setting default autoclose time
    var autoCloseTime = (autoCloseTime === false)? false : 5000;
    
    gmService.messages.push(
      {
        text: message,
        type: type,
        cssClass: messageTypeToClass(type)
      }
    );

    // if autoCloseTime === false, no autoclose
    // if autoClose is not false && is a number
    if(autoCloseTime !== false && typeof autoCloseTime !== NaN){
      removeMessageFromTop(autoCloseTime);
    }
  }


  function removeMessageFromTop(closeInTime){
    console.log('timeout started', closeInTime);
    
    timeoutInstance = $timeout(function(){
      console.log('timeout triggered');

      gmService.messages.shift();
    }, closeInTime);
  }


  function isMessageDuplicate(messageInput){
    console.log(messageInput, 'messageInput-----');
    var duplicateMessageId = false;
    
    gmService.messages.forEach(function(item, index){
      if (item.text === messageInput){
        duplicateMessageId = index;
      }

    });
    console.log(duplicateMessageId, 'duplicateMessageId-----');
    duplicateMessageId
    return duplicateMessageId;
  }


  function removeMessage(messageId){
    gmService.messages.splice(messageId, 1);
    $timeout.cancel(timeoutInstance);
  }


  function messageTypeToClass(type){
    var cssClass = 'alert-info';

    if(type === 'warning'){
      cssClass = 'alert-warning';

    }else if(type === 'success'){
      cssClass = 'alert-success';

    }else if(type === 'error'){
      cssClass = 'alert-danger';

    }else if(type === 'info'){
      cssClass = 'alert-info';

    }

    return cssClass;
  }

  return gmService;

}]);





