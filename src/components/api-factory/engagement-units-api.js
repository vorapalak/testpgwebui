angular.module('engagementUnitsApi', [
  'ngResource'
])
.factory('engagementUnitsApi', [
  'ENV',
  '$resource',
  function engagementUnitsApi (ENV, $resource, _) {
    const URL = ENV.URL + '/Api/Nps/Export/EngUnits/'

    return $resource(URL, {}, {
      query: {
        method: 'GET',
        params: {clientId: null},
        isArray: true,
        transformResponse: [
          angular.fromJson,
          convert
        ]
      }
    })

    function convert (data) {
      return data.response.map(function (units) {
        return {id: units.unitId, label: units.name, roleId: units.roleIds}
      })
    }
  }
])
