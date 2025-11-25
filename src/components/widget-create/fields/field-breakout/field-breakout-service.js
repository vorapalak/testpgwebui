'use strict';

fieldBreakoutModule.factory('fieldBreakoutService', ['fieldPeerGroupService',
                                                     'timeFrameProperty',
                                            function(fieldPeerGroupService,
                                                     timeFrameProperty){

  var breakoutService = {};

  breakoutService.reset = function(){
    breakoutService.breakoutList = null;
    breakoutService.breakoutSelected = null;
  }

  // Method needed to getBreakout because
  // the breakoutID will be timeframeID or PeerGroupId if that was selected
  breakoutService.getBreakout = function(){

    if(breakoutService.breakoutSelected){
      // If breakout by peerGroup
      if(breakoutService.breakoutSelected.breakoutTypeId === 1){

        breakoutService.breakoutSelected.itemId = (fieldPeerGroupService.peerGroupSelected)? fieldPeerGroupService.peerGroupSelected.peerGroupId: null;

      // If breakout by Timeframe
      }else if(breakoutService.breakoutSelected.breakoutTypeId == 2){

        breakoutService.breakoutSelected.itemId = (timeFrameProperty.timeFrame)? timeFrameProperty.timeFrame.id : null;

      }      
      return breakoutService.breakoutSelected;    
    
    }else{

      return {
        itemId: 0,
        breakoutTypeId: 0
      };
    
    }
    
    

  }

  return breakoutService;

}]);