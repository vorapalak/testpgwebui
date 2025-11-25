describe('fieldPeerGroupService', function () {
  var spyObj = jasmine.createSpyObj
  var target
  var underscoreSpy = spyObj('_', ['chain'])
  var chainSpy = spyObj('chain', ['groupBy'])
  var groupBySpy = spyObj('groupBy', ['map'])
  var mapSpy = spyObj('map', ['value'])
  beforeEach(module('fieldPeerGroupModule'))
  beforeEach(module(function ($provide) {
    underscoreSpy.chain.and.returnValue(chainSpy)
    chainSpy.groupBy.and.returnValue(groupBySpy)
    groupBySpy.map.and.returnValue(mapSpy)
    $provide.value('_', underscoreSpy)
  }))
  beforeEach(inject(function (fieldPeerGroupService) {
    target = fieldPeerGroupService
  }))
  describe('reset()', function () {
    beforeEach(function () {
      target.peerGroupList = []
      target.peerGroupSelected = []
      target.reset()
    })
    it('peerGroupList and peerGroupSelected should be null', function () {
      expect(target.peerGroupList).toBe(null)
      expect(target.peerGroupSelected).toBe(null)
    })
  })
  describe('getPeerGroupDataFromResults()', function () {
    var resultMock
    var returnValue
    describe('with invalid results data', function () {
      beforeEach(function () {
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with empty results data', function () {
      beforeEach(function () {
        resultMock = []
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with peerGroupN geater than peerGroupMinimumN and one item', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 8
        }]
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be the item', function () {
        expect(returnValue).toEqual({
          peerGroupN: 8
        })
      })
    })
    describe('with peerGroupN geater than peerGroupMinimumN and one item without peerGroupN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: null
        }]
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be null', function () {
        expect(returnValue).toBe(null)
      })
    })
    describe('with peerGroupN geater than peerGroupMinimumN and more one item', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 6
        }, {}]
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be null', function () {
        expect(returnValue).toBe(resultMock[0])
      })
    })
    describe('with peerGroupN less than peerGroupMinimumN', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 6
        }]
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be peerGroupDataWith  6', function () {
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
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be peerGroupDataWith 8', function () {
        expect(returnValue).toEqual({
          peerGroupN: 8,
          peerGroupMinimumN: 10
        })
      })
    })
    describe('with more than one item in peerGroupData array', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 8
        }, {
          peerGroupN: 6
        }]
        mapSpy.value.and.returnValue(resultMock)
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults with the less value', function () {
        expect(returnValue).toEqual(resultMock[1])
      })
    })
    describe('with more than one item in peerGroupData array with same value', function () {
      beforeEach(function () {
        resultMock = [{
          peerGroupN: 39
        }, {
          peerGroupN: 39
        }]
        mapSpy.value.and.returnValue([{
          peerGroupN: 39
        }])
        returnValue = target.getPeerGroupDataFromResults(resultMock)
      })
      it('the return from getPeerGroupDataFromResults should be first item from array', function () {
        expect(returnValue).toEqual(resultMock[1])
      })
    })
  })
  describe('getPeerGroupName()', function () {
    var peerGroupInfoReturnNull = null
    var peerGroupInfoReturnNullWithoutLabel = null
    var peerGroupInfoReturnData = null
    var peerGroupInfoReturnDataWithoutLabel = null
    describe('getPeerGroupName with peerGroupInfo null', function () {
      beforeEach(function () {
        peerGroupInfoReturnNull = target.getPeerGroupName(null)
        peerGroupInfoReturnNullWithoutLabel = target.getPeerGroupName(null, true)
        peerGroupInfoReturnData = target.getPeerGroupName({
          name: 'Not Aplicable'
        })
        peerGroupInfoReturnDataWithoutLabel = target.getPeerGroupName({
          name: 'Not Aplicable'
        }, true)
      })
      it('should get peerGroup label', function () {
        expect(peerGroupInfoReturnNull).toBe('Peer Group ')
      })
      it('should get empty string', function () {
        expect(peerGroupInfoReturnNullWithoutLabel).toBe('')
      })
      it('should get peerGroupName with Label', function () {
        expect(peerGroupInfoReturnData).toBe('Peer Group Not Aplicable')
      })
      it('should get peerGroupName with Label', function () {
        expect(peerGroupInfoReturnDataWithoutLabel).toBe('Not Aplicable')
      })
    })
  })
  describe('peerGroupNHasData()', function () {
    var peerGroupNdataValid
    var peerGroupNdataInvalid
    beforeEach(function () {
      peerGroupNdataValid = target.peerGroupNHasData([{}])
      peerGroupNdataInvalid = target.peerGroupNHasData(null)
    })
    it('should be return true', function () {
      expect(peerGroupNdataValid).toBe(true)
    })
    it('should be return false', function () {
      expect(peerGroupNdataInvalid).toBe(false)
    })
  })
  describe('getPeerGroupNOrEmptyMessage()', function () {
    var peerGroupData,
      emptyMessage
    beforeEach(function () {
      target.getPeerGroupNOrEmptyMessage(peerGroupData, emptyMessage)
    })
    describe('testing with peerGroupNdata invalid', function () {
      var returnResult
      beforeEach(function () {
        emptyMessage = 'empty data'
        returnResult = target.getPeerGroupNOrEmptyMessage(peerGroupData, emptyMessage)
      })
      it('should return emptyMessage', function () {
        expect(returnResult).toBe(emptyMessage)
      })
    })
    describe('testing with peerGroupNdata less then compared value', function () {
      var returnResult
      beforeEach(function () {
        peerGroupData = [{
          peerGroupN: 5
        }]
        returnResult = target.getPeerGroupNOrEmptyMessage(peerGroupData, emptyMessage)
      })
      it('should return N<7', function () {
        expect(returnResult).toBe('N<7')
      })
    })
    describe('testing with peerGroupNdata greater then compared value', function () {
      var returnResult
      beforeEach(function () {
        emptyMessage = 'no data'
        peerGroupData = [{
          peerGroupN: 8
        }]
        returnResult = target.getPeerGroupNOrEmptyMessage(peerGroupData, emptyMessage)
      })
      it('should return error message', function () {
        expect(returnResult).toBe(emptyMessage)
      })
    })
  })
  describe('getPeerGroupN()', function () {
    describe('testing with invalid data', function () {
      var returnResult
      beforeEach(function () {
        returnResult = target.getPeerGroupN('', null)
      })
      it('the return should be null', function () {
        expect(returnResult).toBe(null)
      })
    })
    describe('testing with valid data', function () {
      var returnResultCurrent
      var returnResultPrevious
      var peerGroupNdata = [{
        peerGroupN: 8
      }, {
        peerGroupN: 6
      }]
      beforeEach(function () {
        returnResultPrevious = target.getPeerGroupN('previousValue', peerGroupNdata)
        returnResultCurrent = target.getPeerGroupN('currentValue', peerGroupNdata)
      })
      it('the previousValue should be N=8', function () {
        expect(returnResultPrevious).toBe('N=8')
      })
      it('the currentValue should be N<7', function () {
        expect(returnResultCurrent).toBe('N<7')
      })
    })
    describe('testing for get with currentValueIsFirt true (when the peerGroupData just have 1 item)', function () {
      var returnResult
      var peerGroupNdata = [{
        peerGroupN: 8
      }]
      beforeEach(function () {
        returnResult = target.getPeerGroupN('currentValue', peerGroupNdata, true)
      })
      it('the return shoul be the first item on array', function () {
        expect(returnResult).toBe('N=8')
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
    describe('testing peergroupNData less or equal than compared value', function () {
      var returnWithLessValue, returnWithCustomCompativeValue
      beforeEach(function () {
        returnWithLessValue = target.getPeerGroupNFromData({ peerGroupN: 7 })
        returnWithCustomCompativeValue = target.getPeerGroupNFromData({ peerGroupN: 19, peerGroupMinimumN: 20 })
      })
      it('the return should be empty data', function () {
        expect(returnWithLessValue).toBe('N=7')
        expect(returnWithCustomCompativeValue).toBe('N<20')
      })
    })
  })
  describe('peerGroupNlessThanValueCompared()', function () {
    var returnWithNull
    var returnWithUndefined
    describe('testing with peerGroup invalid', function () {
      beforeEach(function () {
        returnWithNull = target.peerGroupNlessThanValueCompared(null)
        returnWithUndefined = target.peerGroupNlessThanValueCompared(undefined)
      })
      it('the return should be false', function () {
        expect(returnWithNull).toBe(false)
        expect(returnWithUndefined).toBe(false)
      })
    })
    describe('testing with peerGroup comparer value', function () {
      var returnLessThan, returnGreaterThan, returnCustomComperative, returnWithZero, returnIsNaN, returnIsUndefined
      beforeEach(function () {
        returnLessThan = target.peerGroupNlessThanValueCompared({ peerGroupN: 6 })
        returnGreaterThan = target.peerGroupNlessThanValueCompared({ peerGroupN: 8 })
        returnCustomComperative = target.peerGroupNlessThanValueCompared({ peerGroupN: 20, peerGroupMinimumN: 30 })
        returnWithZero = target.peerGroupNlessThanValueCompared({ peerGroupN: 0 })
        returnIsNaN = target.peerGroupNlessThanValueCompared({ peerGroupN: 'loremIpsum' })
        returnIsUndefined = target.peerGroupNlessThanValueCompared({peerGroupN: undefined})
      })
      it('the return should be validate', function () {
        expect(returnLessThan).toBe(true)
        expect(returnGreaterThan).toBe(false)
        expect(returnCustomComperative).toBe(true)
        expect(returnWithZero).toBe(true)
        expect(returnIsNaN).toBe(false)
        expect(returnIsUndefined).toBe(false)
      })
    })
  })
})
