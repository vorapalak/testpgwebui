describe('ndnqiUnitTypesApi', function () {
  const spy = jasmine.createSpy

  let api, ENV, $resource, resourceStub, options

  beforeEach(module('ndnqiUnitTypesApi', function ($provide) {
    ENV = {URL: 'TEST URL'}
    $resource = spy()
    resourceStub = {}
    $provide.value('$resource', $resource)
    $provide.value('ENV', ENV)

    $resource.and.callFake(function (url, params, _options_) {
      options = _options_
      return resourceStub
    })
  }))

  beforeEach(inject(function (ndnqiUnitTypesApi) {
    api = ndnqiUnitTypesApi
  }))

  it('should return a resource object', function () {
    expect(api).toBe(resourceStub)
  })

  it('should be configured to use environment API url', function () {
    expect($resource).toHaveBeenCalledWith(
      jasmine.stringMatching('^' + ENV.URL),
      jasmine.anything(),
      jasmine.anything())
  })

  describe('query ()', function () {
    it('should be configured as a GET array request', function () {
      expect(options.query.method).toBe('GET')
      expect(options.query.isArray).toBe(true)
    })

    it('should expect clientId as a param', function () {
      expect(options.query.transformResponse[0]).toBe(angular.fromJson)
    })

    it('should parse JSON response', function () {
      expect(options.query.transformResponse[0]).toBe(angular.fromJson)
    })

    it('should map response unit types as id and label', function () {
      const compareObj = {id: {}, label: {}, units: []}
      const convert = options.query.transformResponse[1]
      const item1 = {id: {}, name: {}, units: []}
      const item2 = {id: {}, name: {}, units: []}
      const result = convert({response: [item1, item2]})
      expect(result.length).toBe(2)
      expect(result[0]).toEqual(compareObj)
      expect(result[1]).toEqual(compareObj)
    })

    it('should map response units as id and label', function () {
      const convert = options.query.transformResponse[1]
      const unit1 = {id: {}, name: {}}
      const unit2 = {id: {}, name: {}}
      const item1 = {units: [unit1]}
      const item2 = {units: [unit2]}
      const result = convert({response: [item1, item2]})
      expect(result[0].units.length).toBe(1)
      expect(result[0].units[0]).toEqual({id: unit1.id, label: unit1.name})
      expect(result[1].units.length).toBe(1)
      expect(result[1].units[0]).toEqual({id: unit2.id, label: unit2.name})
    })
  })
})
