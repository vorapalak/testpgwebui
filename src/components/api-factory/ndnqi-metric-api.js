angular.module('ndnqiMetricApi', [])
.factory('ndnqiMetricApi', [
  '$q',
  function NdnqiMetricApi ($q) {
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
