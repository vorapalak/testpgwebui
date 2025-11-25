describe('npsUnitApi', function () {
  var api
    , resource
    , resourceObj
    , ENV
    , config

  beforeEach(module('npsUnitApi'))

  beforeEach(module(function ($provide) {
    resourceObj = {}

    resource = jasmine.createSpy('$resouce').and.callFake(function (u, p, c) {
      config = c
      return resourceObj
    })

    ENV = {URL: 'test'}
    $provide.value('$resource', resource);
    $provide.value('ENV', ENV)
  }))

  beforeEach(inject(function (npsUnitApi) {
    api = npsUnitApi
  }))

  it('should create resource to peer groups endpoint', function () {
    expect(resource).toHaveBeenCalledWith(
      jasmine.stringMatching('^' + ENV.URL)
    , jasmine.anything()
    , jasmine.objectContaining({
        query: jasmine.objectContaining({
          method: 'GET'
        , isArray: true
        })
      }))

    expect(api).toBe(resourceObj)
  })

  describe('.query(..)', function () {
    var data = {
      response: {
        units: [
          {id: 1, name: 'A'}
        , {id: 2, name: 'B'}
        ]
      }
    }

    var dataJson = JSON.stringify(data)

    it('should transform response to domain format', function () {
      var units = config.query.transformResponse.reduce(function (a, fn) {
        return fn(a)
      }, dataJson)

      expect(units.length).toEqual(data.response.units.length)
      expect(units[0].id).toEqual(data.response.units[0].id)
      expect(units[0].label).toEqual(data.response.units[0].name)
      expect(units[1].id).toEqual(data.response.units[1].id)
      expect(units[1].label).toEqual(data.response.units[1].name)
    })
  })
})
