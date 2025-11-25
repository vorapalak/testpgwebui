angular.module('export.engagement.routes', [
  'ui.router',
  'export.engagement.form',
  'userProfileModule'
])
.config([
  '$stateProvider',
  function ($stateProvider) {
    $stateProvider.state('engagement-export', {
      url: '/engagement/export',
      template: '<engagement-form></engagement-form>',
      params: {
        hierarchyTypeKey: {
          type: 'int',
          value: 0,
          array: false,
        },
      },
      onEnter: [
        '$state',
        'userProfileService',
        'boardService',
        function ($state, userProfile, boardService) {
          if (!userProfile.exists) return $state.go('login')
          if (userProfile.isMagnetAuthorized && !userProfile.isMagnetSuppressed && userProfile.isEngagementAuthorized) return

          const boardId = boardService.getDefaultBoard()

          if (!boardId) return $state.go('board/create', null, {reload: true})
          return $state.go('board', {boardId: boardId}, {reload: true})
        }
      ]
    })
  }
])
