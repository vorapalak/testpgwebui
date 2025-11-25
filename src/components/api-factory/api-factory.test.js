describe('api factory tests', function () {
  var api
    , resource
    , ENV

  beforeEach(module('apiFactory'))

  beforeEach(module(function($provide) {
    ENV = {URL: "mockUrl"}
    resource = jasmine.createSpy()
    resource.and.callFake(function (url, params, config) {
      return {
        url: url,
        params: params,
        config: config
      }
    })

    $provide.value("ENV", ENV)
    $provide.value("$resource", resource)
  }))

  beforeEach(inject(function($injector) {
    api = $injector.get("apiFactory")
  }))

  it("Api is created by $resource provider", function () {
    var resourceUrl = ENV.URL + "/api/:actionName"
    expect(resource).toHaveBeenCalledWith(resourceUrl, {}, jasmine.objectContaining({
      timeoutLogout: jasmine.any(Object)
    }))
  })

  describe("resources settings", function () {
    it("timeoutLogout", function () {
      expect(api.config.timeoutLogout).toEqual({
        method: 'GET',
        params: {},
        url: ENV.URL + "/api/" + 'TimeoutLogout',
      })
    })

    it("logout", function () {
      expect(api.config.logout).toEqual({
        method: 'GET',
        params: {},
        url: ENV.URL + "/api/" + 'Logout',
      })
    })

    it('getAccountsForExternalLogin', function () {
      expect(api.config.getAccountsForExternalLogin).toEqual({
        method: 'GET',
        params: {
          actionName: 'GetAccountsForExternalLogin',
        },
        transformResponse: jasmine.any(Function)
      })
    })

    it('token', function () {
      expect(api.config.token).toEqual({
        method: 'POST',
        params: {},
        url: ENV.URL + '/token',
        headers: {
          'Content-Type': 'application/json, application/x-www-form-urlencoded'
        },
        transformResponse: jasmine.any(Function)
      })
    })

    it('isNewVersion', function () {
      expect(api.config.isNewVersion).toEqual({
        method: 'GET',
        params: {
          actionName: 'version'
        },
        transformResponse: jasmine.any(Function)
      })
    })

    it('accounts', function () {
      expect(api.config.accounts).toEqual({
        method: 'GET',
        params: {
          actionName: 'accounts'
        },
        transformResponse: jasmine.any(Function)
      })
    })

    it('getAccountDetails', function () {
      expect(api.config.getAccountDetails).toEqual({
        method: 'GET',
        params: {
          actionName: 'GetAccountDetails'
        },
        transformResponse: jasmine.any(Function)
      })
    })
  })
})
