angular.module('utilityModule.questions', [])
.factory('questions', [
  function () {
    function isPG (type) {
      return type === 'PG Section' || type === 'PG Overall' || type === 'PG Question'
    }

    function isCahps (type) {
      return type === 'CAHPS Question' || type === 'CAHPS Domain' || type === 'CAHPS Overall' || type === 'Global Survey Items' || type === 'Global'
    }

    return {
      isPG: isPG,
      isCahps: isCahps
    }
  }
])
