angular.module('pxUnitAdminModule.config', [
    'ui.router',
    'userProfileModule'
  ])
  .config([
    '$stateProvider',
    function ($stateProvider) {
      $stateProvider
      .state('px-admin', {
        url: '/px/admin',
        templateUrl: 'components/widget/widget-scent-magnet/px-unit-admin/px-unit-admin.html',
        controller: 'PxUnitAdminController',
        controllerAs: 'pxAdmin',
        onEnter: [
          '$state',
          'userProfileService',
          'boardService',
          function ($state, userProfile, boardService) {
            if (!userProfile.exists) return $state.go('login')
            if (userProfile.isMagnetAuthorized) return
  
            const boardId = boardService.getDefaultBoard()
  
            if (!boardId) return $state.go('board/create', null, {reload: true})
            return $state.go('board', {boardId: boardId}, {reload: true})
          }
        ]
      })
    }
  ])
  