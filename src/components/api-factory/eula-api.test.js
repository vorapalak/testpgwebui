describe('eula api', function () {
  var api,
    resource,
    resourceValue,
    ENV

  beforeEach(module('eulaApiModule'))

  beforeEach(module(function ($provide) {
    ENV = {URL: 'mockUrl'}
    resourceValue = {$get: function () {}}

    resource = jasmine.createSpy()
    resource.and.callFake(function () {
      return resourceValue
    })

    $provide.value('ENV', ENV)
    $provide.value('$resource', resource)
  }))

  beforeEach(inject(function ($injector) {
    api = $injector.get('eulaApi')
  }))

  it('should call resource with proper endpoint URL', function () {
    expect(resource).toHaveBeenCalledWith(ENV.URL + '/api/EndUserLicenseAgreement')
  })

  it('api is $resource returned value', function () {
    expect(api).toBe(resourceValue)
  })
})
