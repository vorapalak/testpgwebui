angular.module('pxExportForm.config', [
  'ui.router',
  'userProfileModule'
])
.config([
  '$stateProvider',
  function ($stateProvider) {
    $stateProvider
    .state('px-export', {
      url: '/px/export',
      templateUrl: 'components/export/px/px-export-form.html',
      controller: 'PxExportFormController',
      controllerAs: 'pxExport',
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
