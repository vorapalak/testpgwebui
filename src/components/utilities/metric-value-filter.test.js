describe('metricValue', function () {
  var target, metrics

  beforeEach(module('utilityModule.metricValue', function ($provide) {
    metrics = jasmine.createSpyObj('metrics', ['isTopBoxScore'])
    $provide.value('metrics', metrics)
  }))

  beforeEach(inject(function ($filter) {
    target = $filter('metricValue')
  }))

  describe('(value, metric)', function () {
    var metric, result
    var value = '42'

    describe('given metric is null', function () {
      beforeEach(function () {
        metric = null
      })

      describe('when filter is called', function () {
        beforeEach(function () {
          result = target(value, metric)
        })

        it('it should return the original value', function () {
          expect(result).toBe(value)
        })
      })
    })

    describe('given metric is NOT top box score', function () {
      beforeEach(function () {
        metric = {}
        metrics.isTopBoxScore.and.returnValue(false)
      })

      describe('when filter is called', function () {
        beforeEach(function () {
          result = target(value, metric)
        })

        it('should check if metric is top box score', function () {
          expect(metrics.isTopBoxScore).toHaveBeenCalledWith(metric)
        })

        it('should return the original value', function () {
          expect(result).toBe(value)
        })
      })
    })

    describe('given metric is top box score', function () {
      beforeEach(function () {
        metric = 'TEST'
        metrics.isTopBoxScore.and.returnValue(true)
      })

      describe('when filter is called', function () {
        beforeEach(function () {
          result = target(value, metric)
        })

        it('should check if metric is top box score', function () {
          expect(metrics.isTopBoxScore).toHaveBeenCalledWith(metric)
        })

        it('should return the original value followed by % sign', function () {
          expect(result).toBe(value + '%')
        })
      })
    })
  })
})
