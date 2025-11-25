describe('npsCategoryApi', function () {
  var api
    , resource
    , resourceObj
    , ENV
    , config

  beforeEach(module('npsCategoryApi'))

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

  beforeEach(inject(function (npsCategoryApi) {
    api = npsCategoryApi
  }))

  it('should create resource to category endpoint', function () {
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
    var si1 = {id: 100, name: 'S1', fullQuestionWording: 'S1 full question text'}
      , si2 = {id: 200, name: 'S2', fullQuestionWording: 'S2 full question text'}
      , si3 = {id: 300, name: 'S3', fullQuestionWording: 'S3 full question text'}


    var data = {
      response: [
        {
          id: 1
        , name: 'A'
        , surveyItems: [si1, si2]
        }
      , {
          id: 2
        , name: 'B'
        , surveyItems: [si3]
        }
      ]
    }

    var dataJson = JSON.stringify(data)

    it('should transform response to domain format', function () {
      var categories = config.query.transformResponse.reduce(function (a, fn) {
        return fn(a)
      }, dataJson)

      expect(categories.length).toEqual(data.response.length)
      expect(categories[0].id).toEqual(data.response[0].id)
      expect(categories[0].label).toEqual(data.response[0].name)
      expect(categories[1].id).toEqual(data.response[1].id)
      expect(categories[1].label).toEqual(data.response[1].name)

      expect(categories[0].questions.length)
        .toEqual(data.response[0].surveyItems.length)

      expect(categories[0].questions[0].id).toEqual(si1.id)
      expect(categories[0].questions[0].label).toEqual(si1.fullQuestionWording)
      expect(categories[0].questions[1].id).toEqual(si2.id)
      expect(categories[0].questions[1].label).toEqual(si2.fullQuestionWording)

      expect(categories[1].questions.length)
        .toEqual(data.response[1].surveyItems.length)

      expect(categories[1].questions[0].id).toEqual(si3.id)
      expect(categories[1].questions[0].label).toEqual(si3.fullQuestionWording)
    })
  })
})
