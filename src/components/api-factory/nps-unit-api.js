angular.module('npsUnitApi', [
  'ngResource'
])
.factory('npsUnitApi', [
  '$resource',
  'ENV',
  function ($resource, ENV) {
    var url = ENV.URL + '/api/Nps/Units'

    return $resource(url, {}, {
      query: {
        method: 'GET',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.units.map(function (unit) {
              return {
                id: unit.id,
                label: unit.name,
                cssId: unit.cssId
              }
            })
          }
        ]
      }
    })
  }
])
