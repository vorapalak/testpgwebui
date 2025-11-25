describe('peergroupApi', function () {
  var api,
    resource,
    resourceObj,
    ENV,
    config

  beforeEach(module('peergroupApi'))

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

  beforeEach(inject(function (peergroupApi) {
    api = peergroupApi
  }))

  it('should create resource to peer groups endpoint', function () {
    expect(resource).toHaveBeenCalledWith(
      jasmine.stringMatching('^' + ENV.URL),
      jasmine.anything(),
      jasmine.objectContaining({
        query: jasmine.objectContaining({
          method: 'GET',
          isArray: true
        }),
        queryByCss: jasmine.objectContaining({
          method: 'POST',
          isArray: true
        })
      }))

    expect(api).toBe(resourceObj)
  })

  describe('.query(..)', function () {
    var data = {
      response: [
        {peerGroupId: 1, name: 'A'},
       {peerGroupId: 1, name: 'B'}
      ]
    }

    var dataJson = JSON.stringify(data)

    it('should transform response to domain format', function () {
      var peergroups = config.query.transformResponse.reduce(function (a, fn) {
        return fn(a)
      }, dataJson)

      expect(peergroups.length).toEqual(data.response.length)
      expect(peergroups[0].id).toEqual(data.response[0].peerGroupId)
      expect(peergroups[0].label).toEqual(data.response[0].name)
      expect(peergroups[1].id).toEqual(data.response[1].peerGroupId)
      expect(peergroups[1].label).toEqual(data.response[1].name)
    })
  })

  describe('.queryByCss(..)', function () {
    var data = {
      response: [
        {peerGroupId: 1, name: 'A'},
       {peerGroupId: 1, name: 'B'}
      ]
    }

    var dataJson = JSON.stringify(data)

    it('should transform response to domain format', function () {
      var peergroups = config.query.transformResponse.reduce(function (a, fn) {
        return fn(a)
      }, dataJson)

      expect(peergroups.length).toEqual(data.response.length)
      expect(peergroups[0].id).toEqual(data.response[0].peerGroupId)
      expect(peergroups[0].label).toEqual(data.response[0].name)
      expect(peergroups[1].id).toEqual(data.response[1].peerGroupId)
      expect(peergroups[1].label).toEqual(data.response[1].name)
    })
  })
})
