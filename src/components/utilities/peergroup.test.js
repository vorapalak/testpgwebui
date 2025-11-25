describe('peergroup', function () {
  var spyObj = jasmine.createSpyObj
  var spy = jasmine.createSpy

  var target
  var underscoreSpy = spyObj('_', ['chain'])
  var chainSpy = spyObj('chain', ['groupBy'])
  var groupBySpy = spyObj('groupBy', ['map'])
  var mapSpy = spyObj('map', ['value'])

  beforeEach(module('utilityModule.peergroup'))

  beforeEach(module(function ($provide) {
    underscoreSpy.chain.and.returnValue(chainSpy)
    chainSpy.groupBy.and.returnValue(groupBySpy)
    groupBySpy.map.and.returnValue(mapSpy)
    $provide.value('_', underscoreSpy)
  }))

  beforeEach(inject(function (peergroup) {
    target = peergroup
  }))
  describe('hasNLessThanMinimumN (result)', function () {
    scenario(3, 5, true)
    scenario(5, 5, false)
    scenario(7, 5, false)
    scenario(6, undefined, true)
    scenario(7, undefined, false)
    scenario(8, undefined, false)

    function scenario (peergroupN, minimumN, expected) {
      describe('given peerGroupN is ' + peergroupN + ' and peerGroupMinimumN is ' +
        minimumN, function () {
        it('should return ' + expected, function () {
          expect(target.hasNLessThanMinimumN({
            peerGroupN: peergroupN,
            peerGroupMinimumN: minimumN
          })).toBe(expected)
        })
      })
    }
  })
  describe('getPeerGroupFromResults()', function () {
    var resultMock
    var returnValue
    describe('with invalid results data', function () {
      beforeEach(function () {
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with empty results data', function () {
      beforeEach(function () {
        resultMock = []
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with peerGroupN greater than peerGroupMinimumN and one item', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 8
        }]
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be the item', function () {
        expect(returnValue).toEqual({
          peerGroupN: 8
        })
      })
    })
    describe('with peerGroupN greater than peerGroupMinimumN and one item without peerGroupN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: null
        }]
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with peerGroupN greater than peerGroupMinimumN and more one item', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 6
        }, {}]
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be null', function () {
        expect(returnValue).toBe(resultMock[0])
      })
    })
    describe('with peerGroupN less than peerGroupMinimumN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 6
        }]
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be peerGroupDataWith  6', function () {
        expect(returnValue).toEqual({
          peerGroupN: 6
        })
      })
    })
    describe('with peerGroupN and custom peerGroupMinimumN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 8,
          peerGroupMinimumN: 10
        }]
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be peerGroupDataWith 8', function () {
        expect(returnValue).toEqual({
          peerGroupN: 8,
          peerGroupMinimumN: 10
        })
      })
    })
    describe('when peerGroups are greater than minimumN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 8,
          peerGroupMinimumN: 6
        },
        {
          peerGroupN: 12,
          peerGroupMinimumN: 6
        }]
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be null', function () {
        expect(returnValue).toEqual(null)
      })
    })
    describe('when peerGroups are less than minimumN', function () {
      var cbMap
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 5,
          peerGroupMinimumN: 6
        },
        {
          peerGroupN: 4,
          peerGroupMinimumN: 6
        }]
        groupBySpy.map.and.callFake(function (cb) {
          cbMap = cb
          return {value: spy().and.returnValue(resultMock)}
        })
        returnValue = target.getPeerGroupFromResults(resultMock)
      })
      it('the return from getPeerGroupFromResults should be peerGroupDataWith 4', function () {
        expect(returnValue).toEqual({
          peerGroupN: 4,
          peerGroupMinimumN: 6
        })
      })
      it('the return from getPeerGroupFromResults should be peerGroupDataWith 4', function () {
        var mapResult = cbMap([{}, {}])
        expect(mapResult).toEqual({})
      })
    })
  })

  describe('getPeerGroupNFromData()', function () {
    describe('testing with invalid peergroupNData', function () {
      var returnPeerGroupNull
      var returnPeerGroupData
      beforeEach(function () {
        returnPeerGroupNull = target.getPeerGroupNFromData(null)
        returnPeerGroupData = target.getPeerGroupNFromData({})
      })
      it('the return should be empty data', function () {
        expect(returnPeerGroupNull).toBe('')
        expect(returnPeerGroupData).toBe('')
      })
    })
    describe('testing peergroupNData greater than compared value', function () {
      var returnWithGreaterValue, returnWithCustomCompativeValue
      beforeEach(function () {
        returnWithGreaterValue = target.getPeerGroupNFromData({ peerGroupN: 8 })
        returnWithCustomCompativeValue = target.getPeerGroupNFromData({ peerGroupN: 19, peerGroupMinimumN: 18 })
      })
      it('the return should be empty data', function () {
        expect(returnWithGreaterValue).toBe('N=8')
        expect(returnWithCustomCompativeValue).toBe('N=19')
      })
    })
    describe('testing peergroupNData less than compared value', function () {
      var returnWithLessValue, returnWithCustomCompativeValue
      beforeEach(function () {
        returnWithLessValue = target.getPeerGroupNFromData({ peerGroupN: 6 })
        returnWithCustomCompativeValue = target.getPeerGroupNFromData({ peerGroupN: 19, peerGroupMinimumN: 20 })
      })
      it('the return should be empty data', function () {
        expect(returnWithLessValue).toBe('N<7')
        expect(returnWithCustomCompativeValue).toBe('N<20')
      })
    })
    describe('testing peergroupNData with 0', function () {
      var returnWithZero
      beforeEach(function () {
        returnWithZero = target.getPeerGroupNFromData({ peerGroupN: 0 })
      })
      it('the return should be empty data', function () {
        expect(returnWithZero).toBe('N<7')
      })
    })
  })
})
