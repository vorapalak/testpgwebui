angular.module('pxDateApi', [])
.factory('pxDateApi', [
  '$q',
  function PxDateApi ($q) {
    return {
      query: function () {
        const values = [
          {id: 0, label: 'Received Date'},
          {id: 1, label: 'Discharge Date'}
        ]

        return angular.extend(values, {
          $promise: $q.when(values)
        })
      }
    }
  }
])
