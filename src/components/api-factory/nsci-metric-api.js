angular.module('nsciMetricApi', [])
.factory('nsciMetricApi', [
  '$q',
  function NsciMetricApi ($q) {
    return {
      query: function () {
        const values = [
          {id: 'Mean', label: 'Mean'},
          {id: 'Median', label: 'Median'}
        ]

        return angular.extend(values, {
          $promise: $q.when(values)
        })
      }
    }
  }
])
