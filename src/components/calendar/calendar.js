'use strict';

var calendarModule = angular.module('calendarModule', []);

calendarModule.config(['$stateProvider', '$urlRouterProvider', function($stateProvider, $urlRouterProvider) {
  $stateProvider
    .state('calendar', {
      url: '/calendar',
      templateUrl: 'components/calendar/calendar.html',
      controller: 'CalendarController',
      controllerAs: 'vm'
    })
}]);


calendarModule.controller('CalendarController', ['$scope',

  function($scope) {

    var vm = this
   
    vm.hi = 'hellow';

    vm.dateFrom = new Date('2011');
    vm.dateTo   = new Date();

    vm.dateRange = {
      startDate: vm.dateFrom,
      endDate: vm.dateTo
    }

  }
]);
