angular.module('ndnqiCategoryApi', [
  'ngResource',
  'utilityModule'
])
.factory('ndnqiCategoryApi', [
  '$resource',
  'ENV',
  '_',
  function ($resource, ENV, _) {
    const URL = ENV.URL + '/Api/Nps/Export/NdnqiCategories'

    return $resource(URL, {}, {
      query: {
        method: 'GET',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          convert
        ]
      }
    })
    function convert (data) {
      return data.response.map(function (category) {
        return {
          id: category.id,
          label: category.name,
          subscales: category.subscales
        }
      })
    }
  }
])
