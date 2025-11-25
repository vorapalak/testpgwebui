describe('widgetState', function () {
  var target

  beforeEach(module('chartsModule.common.states'))

  beforeEach(inject(function (widgetState) {
    target = widgetState
  }))

  describe('isError (state)', function () {
    scenario('LOADING', false)
    scenario('LOADED', false)
    scenario('NO_DATA_AVAILABLE', true)
    scenario('PEERGROUP_N_LESS_THAN_MINIMUM', true)
    scenario('REQUEST_TIMEOUT', true)
    scenario('NO_SITE_PERMISSIONS', true)

    function scenario (state, expected) {
      describe('given state is ' + state, function () {
        it('should return ' + expected, function () {
          expect(target.isError(state)).toBe(expected)
        })
      })
    }
  })
})
