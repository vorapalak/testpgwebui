describe('widgetMessage', function () {
  var target, states

  beforeEach(module('chartsModule.common.states'))
  beforeEach(module('chartsModule.common.messages'))

  beforeEach(inject(function (widgetMessage, widgetState) {
    target = widgetMessage
    states = widgetState
  }))

  describe('get (state, [args])', function () {
    describe('given state is NO_DATA_AVAILABLE', function () {
      it('should return the appropriate message', function () {
        expect(target.get(states.NO_DATA_AVAILABLE))
          .toBe(target.NO_DATA_AVAILABLE)
      })
    })

    describe('given state is REQUEST_TIMEOUT', function () {
      it('should return the appropriate message', function () {
        expect(target.get(states.REQUEST_TIMEOUT))
          .toBe(target.REQUEST_TIMEOUT)
      })
    })

    describe('given state is NO_SITE_PERMISSIONS', function () {
      it('should return the appropriate message', function () {
        expect(target.get(states.NO_SITE_PERMISSIONS))
          .toBe(target.NO_SITE_PERMISSIONS)
      })
    })

    describe('given state is not supported', function () {
      it('should throw an error', function () {
        expect(function () {
          target.get(states.LOADING)
        }).toThrow()
      })
    })

    describe('given state is unknown', function () {
      it('should throw', function () {
        expect(function () {
          target.get('UNKNOWN STATE')
        }).toThrowError('No message for current widget state: ' + 'UNKNOWN STATE')
      })
    })

    describe('given state is PEERGROUP_N_LESS_THAN_MINIMUM', function () {
      it('should not throw', function () {
        expect(function () {
          target.get(states.PEERGROUP_N_LESS_THAN_MINIMUM)
        }).not.toThrow()
      })
    })

    describe('given state is unknown', function () {
      it('should throw', function () {
        expect(function () {
          target.get('UNKNOWN STATE')
        }).toThrowError('No message for current widget state: ' + 'UNKNOWN STATE')
      })
    })
  })
})
