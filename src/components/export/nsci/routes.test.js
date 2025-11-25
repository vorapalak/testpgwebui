describe('routes.js', function () {
  const spyObj = jasmine.createSpyObj

  let stateProvider, onEnter

  beforeEach(function () {
    module('ui.router', function ($stateProvider) {
      stateProvider = $stateProvider
      spyOn(stateProvider, 'state')

      stateProvider.state.and.callFake(function (_, options) {
        onEnter = options.onEnter[options.onEnter.length - 1]
      })
    })

    module('export.nsci.routes')
    inject()
  })

  describe('config(..)', function () {
    it('should configure state provider', function () {
      expect(stateProvider.state).toHaveBeenCalledWith(
        'nsci-export',
        jasmine.objectContaining({
          url: '/nsci/export',
          template: '<nsci-form></nsci-form>',
        })
      )
    })
  })

  describe('onEnter', function () {
    let state, userProfile, boardService

    beforeEach(function () {
      state = spyObj('$state', ['go'])
      boardService = spyObj('boardService', ['getDefaultBoard'])
      userProfile = {}
    })

    describe('when user profile does NOT exists', function () {
      beforeEach(function () {
        userProfile.exists = false
        onEnter(state, userProfile, boardService)
      })

      it('should redirect to login page', function () {
        expect(state.go).toHaveBeenCalledWith('login')
      })
    })

    describe('when user profile exits', function () {
      beforeEach(function () {
        userProfile.exists = true
      })

      describe('and is magnet authorized and NOT magnet suppressed', function () {
        beforeEach(function () {
          userProfile.isMagnetAuthorized = true
          userProfile.isMagnetSuppressed = false
          onEnter(state, userProfile, boardService)
        })

        it('should NOT redirect the user', function () {
          expect(state.go.calls.any()).toBe(false)
        })
      })

      notAuthorizedScenario(true, true, true)
      notAuthorizedScenario(true, true, false)
      notAuthorizedScenario(false, false, true)
      notAuthorizedScenario(false, false, false)
      notAuthorizedScenario(false, true, true)
      notAuthorizedScenario(false, true, false)

      function notAuthorizedScenario (authorized, suppressed, hasBoard) {
        describe('and is ' + (authorized ? '' : 'NOT') + ' magnet authorized and is ' +
        (suppressed ? '' : 'NOT') + ' magnet suppressed', function () {
          beforeEach(function () {
            userProfile.isMagnetAuthorized = authorized
            userProfile.isMagnetSuppressed = suppressed
          })

          describe('and does ' + (hasBoard ? '' : 'NOT') + ' have a default board',
            function () {
              let boardId

              beforeEach(function () {
                boardId = hasBoard ? 42 : null
                boardService.getDefaultBoard.and.returnValue(boardId)
                onEnter(state, userProfile, boardService)
              })

              it('should redirect user to ' + (hasBoard ? 'board ' + boardId : 'board/create'),
                function () {
                  if (hasBoard) return expect(state.go).toHaveBeenCalledWith('board', {boardId: boardId}, {reload: true})
                  expect(state.go).toHaveBeenCalledWith('board/create', null, {reload: true})
                }
              )
            }
          )
        })
      }
    })
  })
})
