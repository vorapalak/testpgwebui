angular.module('pxUnitAdminApi', [
    'ngResource'
  ])
  .factory('pxUnitAdminApi', [
    '$resource',
    'ENV',
    function ($resource, ENV) {
      var URL = ENV.URL;
      var pxUnitAdmin = '/Api/Nps/PxUnitAdmin';
      var pxUnitHierarchy = '/Api/Nps/GetUserHierarchy';
  
      return $resource(URL, {}, {
        pxunitadminquery: {
          method: 'POST',
          url: URL + pxUnitAdmin
        },
        hierarchyquery: {
          method: 'GET',
          url: URL + pxUnitHierarchy,
          transformResponse: function (data, header) {
            data = JSON.parse(data)
            return data
          }
        },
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