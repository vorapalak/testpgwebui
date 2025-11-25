describe('userProfileService', function () {
  var userProfile, sessionStorage

  const properties = [
    'accountId',
    'services',
    'clientId',
    'token',
    'isMagnetAuthorized',
    'isMagnetSuppressed',
    'isEngagementAuthorized'
  ]

  beforeEach(module('userProfileModule'))

  beforeEach(module(function ($provide) {
    sessionStorage = jasmine.createSpyObj('$sessionStorage', ['reset'])
    $provide.value('$sessionStorage', sessionStorage)
  }))

  beforeEach(inject(function ($injector) {
    userProfile = $injector.get('userProfileService')
  }))

  describe('and userProfile doens\'t exist', function () {
    properties.forEach(function (prop) {
      it('should throw on get ' + prop, function () {
        expect(function () {
          userProfile[prop]
        }).toThrow()
      })
    })
  })

  describe('and userProfile exists', function () {
    beforeEach(function () {
      sessionStorage.userProfile = {}
    })

    properties.forEach(function (prop) {
      describe('get ' + prop, function () {
        var value = {}

        beforeEach(function () {
          sessionStorage.userProfile[prop] = value
        })

        it('should return ' + prop + '\'s value', function () {
          expect(userProfile[prop]).toBe(value)
        })
      })
    })

    describe('reset()', function () {
      beforeEach(function () {
        userProfile.reset()
      })

      it('should remove userProfile from sessionStorage', function () {
        expect(sessionStorage.userProfile).toBe(undefined)
      })
    })

    describe('exists()', function () {
      it('should remove userProfile from sessionStorage', function () {
        expect(userProfile.exists).toBe(true)
      })
    })
  })
})
