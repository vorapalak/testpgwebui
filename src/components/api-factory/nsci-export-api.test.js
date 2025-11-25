describe('nsciExportApi', function () {
  const spyObj = jasmine.createSpyObj

  let api, http, rootScope
  let ENV = {URL: 'mockurl'}

  beforeEach(module('nsciExportApi'))

  beforeEach(module(function ($provide) {
    http = jasmine.createSpyObj('$http', ['post'])
    $provide.value('$http', http)
    $provide.value('ENV', ENV)
  }))

  beforeEach(inject(function ($injector, $rootScope) {
    api = $injector.get('nsciExportApi')
    rootScope = $rootScope
  }))

  describe('createExport', function () {
    let postPromise, successCb, errorCb
    const options = {}
    const cancellation = {}

    beforeEach(function () {
      postPromise = spyObj('post', ['then'])
      http.post.and.returnValue(postPromise)

      postPromise.then.and.callFake(function (success, error) {
        successCb = success
        errorCb = error
      })

      api.createExport(options, cancellation)
    })

    it('should have getExportData http request called', function () {
      expect(http.post).toHaveBeenCalledWith(
        ENV.URL + '/api/nps/export/nsciexport',
        options,
        {responseType: 'arraybuffer', timeout: cancellation})
    })

    describe('when post is successful', function () {
      let result

      describe('and status is 204', function () {
        beforeEach(function () {
          result = successCb({status: 204})
        })

        it('should reject promise with NO_DATA_AVAILABLE error', function (done) {
          expect(result.$$state.status).toBe(2)
          result.then(null, function (error) {
            expect(error.type).toBe(api.errorTypes.NO_DATA_AVAILABLE)
            done()
          })

          rootScope.$apply()
        })
      })

      describe('and status is NOT 204', function () {
        const mockResponse = {data: 'testresponse'}

        beforeEach(function () {
          result = successCb(mockResponse)
        })

        it('should return a pdf blob using response data', function () {
          expect(result.type).toBe('application/pdf')
          expect(result.size).toBe(mockResponse.data.length)
        })
      })
    })

    describe('when post fails', function () {
      let result, mockResponse

      describe('and response status is -1', function () {
        beforeEach(function () {
          mockResponse = {status: -1}
          result = errorCb(mockResponse)
        })

        it('should reject the promise with REQUEST_CANCELLED error', function () {
          result.then(null, function (error) {
            expect(error.type).toBe(api.errorTypes.REQUEST_CANCELLED)
            expect(error.resopnse).toBe(mockResponse)
          })
        })
      })

      describe('and response status is NOT -1', function () {
        beforeEach(function () {
          mockResponse = {status: -1}
          result = errorCb(mockResponse)
        })

        it('should reject the promise with RESPONSE_ERROR error', function () {
          result.then(null, function (error) {
            expect(error.type).toBe(api.errorTypes.RESPONSE_ERROR)
            expect(error.resopnse).toBe(mockResponse)
          })
        })
      })
    })
  })
})
