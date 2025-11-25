angular.module('ndnqiUnitTypesApi', [
  'ngResource'
])
.factory('ndnqiUnitTypesApi', [
  'ENV',
  '$resource',
  function NdnqiUnitTypesApi (ENV, $resource) {
    const URL = ENV.URL + '/Api/Nps/Export/NdnqiUnitTypes'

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
      return data.response.map(function (unitType) {
        return {
          id: unitType.id,
          label: unitType.name,
          units: unitType.units.map(function (unit) {
            return {
              id: unit.id,
              label: unit.name
            }
          })
        }
      })
    }
  }
])
