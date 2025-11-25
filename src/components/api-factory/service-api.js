// Service has
//   dateType &
//   surveyItems
//   peerGroups
//   breakout

'use strict';

var serviceApiModule = angular.module('serviceApiModule',
  [
    'ngResource'
  ]);

serviceApiModule.factory('serviceApi', ['$resource', 'ENV', function($resource, ENV){

  var uiMockUrl = '/mockjson';
  var apiUrl    = ENV.URL + '/api/service';
  var url = apiUrl;

  // FOR MOCK
  // return $resource(uiMockUrl + '/getSurveyItems-success.json');
  return $resource(
    url + '/:serviceId/:actionName',
    {},
    {
      getSurveyItems: {
        method: 'GET',
        // url: uiMockUrl + '/getSurveyItems-success.json',
      }
    }
  );

}]);