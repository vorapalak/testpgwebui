'use strict';

var datePickerModule = angular.module('datePickerModule', []);

datePickerModule.directive('datePicker', [function(){
  var dateFormat = "MM/DD/YYYY";

  function link(scope, element, attrs, ngModel) {
    if (!ngModel) return; // do nothing if no ng-model
    console.log('ngModel', angular.copy(ngModel));
    
    scope.$watch(function () {
      return ngModel.$modelValue;
    }, function(newValue) {

      var inputDates = angular.copy(ngModel)
      var datePickerDate = $(element).find('#simple-calendar').DatePickerGetDate();
      var datePikcerDateStart = moment(datePickerDate[0][0]).format(dateFormat);
      var datePikcerDateEnd = moment(datePickerDate[0][1]).format(dateFormat);

      // clear calendar when vewValue is undefined or null
      if(typeof ngModel.$viewValue == 'undefined' || ngModel.$viewValue == null){
        $(element).find('#simple-calendar').DatePickerClear();
      // if ngModel & datePicker dates are the same do nothing
      }else if(
          ngModel.$viewValue.startDate === datePikcerDateStart &&
          ngModel.$viewValue.endDate === datePikcerDateEnd          
        ){
        // Do nothing
      }else{
        $(element).find('#simple-calendar').DatePickerSetDate([ngModel.$viewValue.startDate, ngModel.$viewValue.endDate]);
      }



    }, true);

  
    function setValue(dateFrom, dateTo, dateType){
      var dateFormat = 'MM/DD/YYYY';

      var dateObject = {
        startDate : moment(dateFrom).format(dateFormat),
        endDate   : moment(dateTo).format(dateFormat),
        dateType  : dateType
      };

      ngModel.$setViewValue(dateObject);
    }

    init();
    function init(){

      var previousDate  = new Date('1/1/2012');
      var todaysDate    = new Date();

      $(element).find('#simple-calendar').DatePicker({
        onRenderCell: function (element, date) {
          return { disabled: (scope.vm.clickDisabled || (date < previousDate) || (date > todaysDate))};
        },
        mode      : 'range',
        inline    : true,
        calendars : 3,
        //date      : [ngModel.$viewValue.startDate, ngModel.$viewValue.endDate],
        onChange  : function(date){

          var isSameRangeVar = isSameRange(date);
          console.log('isSameRangeVar', isSameRangeVar);

          if(scope.vm.staticToDate){
            date[1] = new Date();
            
            $(element).find('#simple-calendar').DatePickerSetDate([date[0], date[1]]);
            
            scope.$evalAsync( setValue(date[0], date[1], 'custom') );
          }else{
            scope.$evalAsync( setValue(date[0], date[1], 'custom') );
          }

          function isSameRange(dateRange){
            if(
                    moment(dateRange[0]).isSame(dateRange[1], "year")
                &&  moment(dateRange[0]).isSame(dateRange[1], "month")
                &&  moment(dateRange[0]).isSame(dateRange[1], "day")
              ){

              return true;
            }else{
              return false;
            }
          }
        }
      });
    }
  }

  return {
    restrict: 'A',
    require: '?ngModel', // get a hold of NgModelController
    scope: {
      // 'dateFrom'  : '=',
      // 'dateTo'    : '=',
      'staticToDate' : '=',
      'clickDisabled' : '='
    },
    templateUrl: 'components/date-picker/date-picker.html',
    controller: 'DatePickerController',
    controllerAs: 'vm',
    bindToController: true, // this will enable controllerAs syntax for IsolateScope
    link: link,
  };


}]);

datePickerModule.controller('DatePickerController', [function(){

  var vm = this;

}])