angular.module('userManagementApi', [
    'ngResource'
  ])
  .factory('userManagementApi', [
    '$resource',
    'ENV',
    function ($resource, ENV) {
      var URL = ENV.URL;
      var userManagement = '/Api/Nps/GetApplicationSSOUrl';
  
      return $resource(URL, {}, {
        userManagementquery: {
          method: 'GET',
          url: URL + userManagement,
          transformResponse: function (data, header) {
            data = JSON.parse(data)
            return data
          }
        },
      })
    }
  ])