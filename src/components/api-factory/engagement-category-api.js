angular.module('engagementCategoryApi', [
  'ngResource',
  'utilityModule'
])
.factory('engagementCategoryApi', [
  'ENV',
  '$resource',
  function (ENV, $resource) {
    const URL = ENV.URL + '/Api/Nps/Export/NsEng/engagementCategories'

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
          label: category.name
        }
      })
    }
  }
])
