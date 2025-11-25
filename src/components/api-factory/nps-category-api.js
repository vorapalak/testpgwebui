angular.module('npsCategoryApi', [
  'ngResource'
])
.factory('npsCategoryApi', [
  '$resource',
  'ENV',
  function ($resource, ENV) {
    var url = ENV.URL + '/api/Nps/Categories'

    return $resource(url, {}, {
      query: {
        method: 'GET',
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.map(function (category) {
              return {
                id: category.id,
                label: category.name,
                questions: category.surveyItems.map(function (question) {
                  return {
                    id: question.id,
                    label: question.fullQuestionWording
                  }
                })
              }
            })
          }
        ]
      }
    })
  }
])
