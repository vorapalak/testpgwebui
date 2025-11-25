describe('metrics', function () {
  var metrics

  beforeEach(module('utilityModule.metrics'))
  beforeEach(inject(function (_metrics_) {
    metrics = _metrics_
  }))

  metricCheck('isMeanScore', {
    TopBoxScore: false,
    TopBoxRank: false,
    MeanScore: true,
    MeanRank: false
  })

  metricCheck('isMeanRank', {
    TopBoxScore: false,
    TopBoxRank: false,
    MeanScore: false,
    MeanRank: true
  })

  metricCheck('isTopBoxScore', {
    TopBoxScore: true,
    TopBoxRank: false,
    MeanScore: false,
    MeanRank: false
  })

  metricCheck('isTopBoxRank', {
    TopBoxScore: false,
    TopBoxRank: true,
    MeanScore: false,
    MeanRank: false
  })

  metricCheck('isScore', {
    TopBoxScore: true,
    TopBoxRank: false,
    MeanScore: true,
    MeanRank: false
  })

  metricCheck('isRank', {
    TopBoxScore: false,
    TopBoxRank: true,
    MeanScore: false,
    MeanRank: true
  })

  function metricCheck (method, values) {
    describe(method + ' (metric)', function () {
      Object.keys(values).forEach(function (name) {
        describe('and metric name is "' + name + '"', function () {
          it('should return ' + values[name], function () {
            expect(metrics[method]({name: name})).toBe(values[name])
          })
        })
      })
    })
  }
})
