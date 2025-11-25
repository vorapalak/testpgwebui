'use strict'

describe('properties.metric', function () {
  var property

  beforeEach(module('properties.metric'))

  beforeEach(inject(function (metricProperty) {
    property = metricProperty
  }))

  describe('reset()', function () {
    beforeEach(function () {
      property.metrics = []
      property.metric = []
      property.surveyItemGroupId = 1
      property.serviceId = 12

      property.reset()
    })

    it('resets metrics to null', function () {
      expect(property.metrics).toBe(null)
    })

    it('resets metric to null', function () {
      expect(property.metric).toBe(null)
    })

    it('resets metric to null', function () {
      expect(property.surveyItemGroupId).toBe(null)
    })

    it('resets metric to null', function () {
      expect(property.serviceId).toBe(null)
    })
  })

  describe('getMetric()', function () {
    var actual,
      expected

    describe('when metrics is null', function () {
      beforeEach(function () {
        property.metrics = null
        actual = property.getMetric()
      })

      it('should return null', function () {
        expect(actual).toBe(null)
      })
    })

    describe('when metric is null', function () {
      beforeEach(function () {
        property.metric = null
        actual = property.getMetric()
      })

      it('should return null', function () {
        expect(actual).toBe(null)
      })
    })

    describe('current selection exists in metrics', function () {
      beforeEach(function () {
        expected = { metricId: 4 }
        property.metric = expected
        property.metrics = [{ metricId: 1 }, expected]
        actual = property.getMetric()
      })

      it('should return the corresponding metric', function () {
        expect(actual).toBe(expected)
      })
    })

    describe('current selection does not exists in metrics', function () {
      beforeEach(function () {
        expected = undefined
        property.metric = { metricId: 4 }
        property.metrics = [{ metricId: 1 }, { metricId: 2 }]
        actual = property.getMetric()
      })

      it('should return undefined', function () {
        expect(actual).toBe(expected)
      })
    })
  })

  describe('getDefault()', function () {
    var actual,
      expected

    describe('when metrics is null', function () {
      beforeEach(function () {
        property.metrics = null
        actual = property.getDefault()
      })

      it('should return null', function () {
        expect(actual).toBe(null)
      })
    })

    describe('when a default metric exists', function () {
      beforeEach(function () {
        expected = { metricId: 1, default: true }
        property.metrics = [
          expected,
          { metricId: 2, default: false },
          { metricId: 4, default: false }
        ]
        actual = property.getDefault()
      })

      it('should return the default metric', function () {
        expect(actual).toBe(expected)
      })
    })

    describe('when a default metric does not exist', function () {
      beforeEach(function () {
        expected = undefined
        property.metrics = [
          { metricId: 3, default: false },
          { metricId: 4, default: false }
        ]
        actual = property.getDefault()
      })

      it('should return undefined', function () {
        expect(actual).toBe(expected)
      })
    })
  })
})
