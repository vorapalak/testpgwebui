describe('ndnqiMetricApi', function () {
  const spyObj = jasmine.createSpyObj

  let api, $q

  beforeEach(module('ndnqiMetricApi', function ($provide) {
    $q = spyObj('$q', ['when'])
    $provide.value('$q', $q)
  }))

  beforeEach(inject(function (ndnqiMetricApi) {
    api = ndnqiMetricApi
  }))

  describe('query ()', function () {
    const promise = {}
    let result

    beforeEach(function () {
      $q.when.and.returnValue(promise)
      result = api.query()
    })

    it('should return Mean and Median metrics', function () {
      verifyMetrics(result)
    })

    it('should return promise', function () {
      expect(result.$promise).toBe(promise)
    })

    function verifyMetrics (metrics) {
      expect(metrics.length).toBe(2)
      expect(metrics[0]).toEqual({id: 'Mean', label: 'Mean'})
      expect(metrics[1]).toEqual({id: 'Median', label: 'Median'})
    }
  })
})
