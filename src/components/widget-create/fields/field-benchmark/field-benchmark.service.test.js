describe('fieldBenchmarkService', function () {
  var spyObj = jasmine.createSpyObj
  var target
  var metrics = spyObj('metrics', ['isScore', 'isRank'])

  beforeEach(module('fieldBenchmarkModule.service'))
  beforeEach(module(function ($provide) {
    $provide.value('metrics', metrics)
  }))
  beforeEach(inject(function (fieldBenchmarkService) {
    target = fieldBenchmarkService
  }))
  describe('getDefaultBenchmark', function () {
    const benchmarks = {
      NotApplicable: {
        benchmarkGroupId: -999,
        benchmarkBy: 'Not Applicable'
      },
      AllRespondents: {
        benchmarkGroupId: 0,
        benchmarkBy: 'All Respondents'
      }
    }
    describe('when metric is top box rank only or mean rank', function () {
      var benchmarkTopBoxRank
      var benchmarkMeanRank
      beforeEach(function () {
        metrics.isRank.and.returnValue(true)
        metrics.isScore.and.returnValue(false)
        benchmarkTopBoxRank = target.getDefaultBenchmark({ name: 'TopBoxRank' })
        benchmarkMeanRank = target.getDefaultBenchmark({ name: 'MeanRank' })
      })
      it('the benchmark should be All Respondents', function () {
        expect(benchmarkTopBoxRank).toEqual(benchmarks.AllRespondents)
      })
      it('the benchmark should be All Respondents', function () {
        expect(benchmarkMeanRank).toEqual(benchmarks.AllRespondents)
      })
    })
    describe('when metric is top box score only or mean score', function () {
      var benchmarkTopBoxScore
      var benchmarkMeanScore
      beforeEach(function () {
        metrics.isRank.and.returnValue(false)
        metrics.isScore.and.returnValue(true)
        benchmarkTopBoxScore = target.getDefaultBenchmark({ name: 'TopBoxScore' })
        benchmarkMeanScore = target.getDefaultBenchmark({ name: 'MeanScore' })
      })
      it('the benchmarkTopBoxScore should be All Not Applicable', function () {
        expect(benchmarkTopBoxScore).toEqual(benchmarks.NotApplicable)
      })
      it('the benchmarkMeanRank should be All Not Applicable', function () {
        expect(benchmarkMeanScore).toEqual(benchmarks.NotApplicable)
      })
    })
  })
})
