describe('npsExportTimeframeApi', function () {
  var api,
    resource,
    resourceObj,
    ENV,
    config

  beforeEach(module('npsExportTimeframeApi'))

  beforeEach(module(function ($provide) {
    resourceObj = {}

    resource = jasmine.createSpy('$resouce').and.callFake(function (u, p, c) {
      config = c
      return resourceObj
    })

    ENV = {URL: 'test'}
    $provide.value('$resource', resource)
    $provide.value('ENV', ENV)
  }))

  beforeEach(inject(function (npsExportTimeframeApi) {
    api = npsExportTimeframeApi
  }))

  it('should create resource to timeframe endpoint', function () {
    expect(resource).toHaveBeenCalledWith(
      jasmine.stringMatching('^' + ENV.URL)
    , jasmine.anything()
    , jasmine.objectContaining({
      query: jasmine.objectContaining({
        method: 'GET',
        isArray: true
      }),
      nsciquery: jasmine.objectContaining({
        method: 'GET',
        isArray: true
      })
    }))

    expect(api).toBe(resourceObj)
  })

  describe('query(..)', function () {
    const q1 = {id: 1}
    const q2 = {id: 2}
    const q3 = {id: 3}
    const q4 = {id: 4}

    const y2015 = {
      year: 2016, quarters: [q4, q2, q3, q1]
    }

    const y2016 = {
      year: 2016, quarters: [q1, q4, q3, q2]
    }

    const resJson = JSON.stringify({
      response: [y2016, y2015]
    })

    let result

    beforeEach(function () {
      result = config.query.transformResponse.reduce(function (a, fn) {
        return fn(a)
      }, resJson)
    })

    it('should return timeframe having quarters ordered by id ascending', function () {
      expect(result).toEqual([
        {
          year: y2016.year,
          quarters: [q1, q2, q3, q4]
        },
        {
          year: y2015.year,
          quarters: [q1, q2, q3, q4]
        }
      ])
    })
  })
})
