describe('ndnqiCategoryApi', function () {
  const spy = jasmine.createSpy

  let api, ENV, $resource, resourceStub, options

  beforeEach(module('ndnqiCategoryApi', function ($provide) {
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

  beforeEach(inject(function (ndnqiCategoryApi) {
    api = ndnqiCategoryApi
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

    it('should parse JSON response', function () {
      expect(options.query.transformResponse[0]).toBe(angular.fromJson)
    })

    it('should map response unit types as id and label', function () {
      const compareObj = {id: {}, label: {}, subscales: []}
      const convert = options.query.transformResponse[1]
      const item1 = {id: {}, name: {}, subscales: []}
      const item2 = {id: {}, name: {}, subscales: []}
      const result = convert({response: [item1, item2]})
      expect(result.length).toBe(2)
      expect(result[0]).toEqual(compareObj)
      expect(result[1]).toEqual(compareObj)
    })
  })
})
