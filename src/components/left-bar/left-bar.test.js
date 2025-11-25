describe('left-bar', function () {
  var $compile, $rootScope, controller
  var accountId = 5

  beforeEach(module('leftBarModule', function ($provide) {
    $provide.value('$sessionStorage', { boards: [], userProfile: {accountId: accountId} })
    $provide.service('boardService', function () {
      this.getDefaultBoard = jasmine.createSpy()
    })
    $provide.value('wizardContainerService', {})
    $provide.value('$state', {})
  }))

  beforeEach(module('templatesModule'))

  beforeEach(inject(function (_$compile_, _$rootScope_, _$controller_) {
    $compile = _$compile_
    $rootScope = _$rootScope_

    controller = _$controller_('LeftBarController', {
      '$scope': $rootScope
    })
  }))

  it('left bar targetUID is userProfile.accountID', function () {
    $compile('<div left-bar-feature></div>')($rootScope)

    $rootScope.$digest()

    expect(controller.targetUID).toBe(accountId)
  })
})
