'use strict';

angular.module('magnetServiceApiModule', ['ngResource']);

angular.module('magnetServiceApiModule').factory('magnetServiceApi', ['$resource', 'ENV', function($resource, ENV){

  var apiUrl    = ENV.URL + '/api';
  var url = apiUrl;
  
  return $resource(url,
    {},
    {
      getPxDashboardWidgetUnits: {
        method: 'GET',
        url: url + '/Nps/Account/{accountId}/PxDashboardWidget/{widgetId}/Units/{serviceId}'
      },

      getPxDashboardWidgetCategories: {
        method: 'GET',
        url: url + '/Nps/Account/{accountId}/PxDashboardWidget/{widgetId}/Categories/{serviceId}'
      }
    }
  );
}]);