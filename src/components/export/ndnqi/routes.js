angular.module('export.ndnqi.routes', [
  'ui.router',
  'export.ndnqi.form',
  'userProfileModule'
])
.config([
  '$stateProvider',
  function ($stateProvider) {
    $stateProvider.state('ndnqi-export', {
      url: '/ndnqi/export',
      template: '<ndnqi-form></ndnqi-form>',
      onEnter: [
        '$state',
        'userProfileService',
        'boardService',
        function ($state, userProfile, boardService) {
          if (!userProfile.exists) return $state.go('login')
          if (userProfile.isMagnetAuthorized && !userProfile.isMagnetSuppressed && !userProfile.isEngagementAuthorized) return

          const boardId = boardService.getDefaultBoard()

          if (!boardId) return $state.go('board/create', null, {reload: true})
          return $state.go('board', {boardId: boardId}, {reload: true})
        }
      ]
    })
  }
])
