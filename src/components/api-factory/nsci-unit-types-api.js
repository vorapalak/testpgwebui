angular.module('nsciUnitTypesApi', [
  'ngResource'
])
.factory('nsciUnitTypesApi', [
  'ENV',
  '$resource',
  function NsciUnitTypesApi (ENV, $resource) {
    const URL = ENV.URL + '/Api/Nps/Export/NsciUnitTypes'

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
