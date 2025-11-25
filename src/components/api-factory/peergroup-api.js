angular.module('peergroupApi', [
  'ngResource'
])
.factory('peergroupApi', [
  '$resource',
  'ENV',
  function ($resource, ENV) {
    var url = ENV.URL + '/api/Service/:serviceId/PeerGroups'

    return $resource(url, {}, {
      query: {
        method: 'GET',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          convert
        ]
      },
      queryByCss: {
        method: 'POST',
        url: ENV.URL + '/api/PeerGroups',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          convert
        ]
      }
    })

    function convert (data) {
      return data.response.map(function (peergroup) {
        return {
          id: peergroup.peerGroupId,
          label: peergroup.name,
          isDefault: peergroup.isDefault
        }
      })
    }
  }
])
