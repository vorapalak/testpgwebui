angular.module('engagementNurseRolesApi', [
    'ngResource'
  ])
  .factory('engagementNurseRolesApi', [
    '$resource',
    'ENV',
    function ($resource, ENV) {
      var URL = ENV.URL + '/api/EngagementRoles'
  
      return $resource(URL, {}, {
        query: {
          method: 'POST',
        //   params: {clientId: null},
          isArray: true,
          transformResponse: [
            angular.fromJson,
            convert
          ]
        }
      })
  
      function convert (data) {
        return data.response.map(function (engrole) {
          return {
            roleId: engrole.roleId,
            roleName: engrole.roleName,
            }
        })
      }
    }
  ])