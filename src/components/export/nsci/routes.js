angular.module('export.nsci.routes', [
  'ui.router',
  'export.nsci.form',
  'userProfileModule'
])
.config([
  '$stateProvider',
  function ($stateProvider) {
    $stateProvider.state('nsci-export', {
      url: '/nsci/export',
      template: '<nsci-form></nsci-form>',
      onEnter: [
        '$state',
        'userProfileService',
        'boardService',
        function ($state, userProfile, boardService) {
            if (!userProfile.exists) return $state.go('login')
            if (userProfile.isMagnetAuthorized && !userProfile.isMagnetSuppressed) return

            const boardId = boardService.getDefaultBoard()

            if (!boardId) return $state.go('board/create', null, {reload: true})
            return $state.go('board', {boardId: boardId}, {reload: true})
        }
      ]
    })
  }
])
