'use strict'

describe('fields.timeFrame.component', function () {
  var $componentController
  var ctrl
  var scope
  var messages
  var timeFrameProperty
  var widgetTypeApi
  var wizardContainer
  var _
  var timeFrames
  var timeFrame
  var result
  var resource

  beforeEach(module('fields.timeFrame.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    messages = jasmine.createSpyObj('messages', ['addMessage'])
    timeFrameProperty = { timeFrame: null, timeFrames: null }
    widgetTypeApi = jasmine.createSpyObj('widgetTypeApi', ['get'])
    wizardContainer = { activeWizard: { current: { id: null } } }
    _ = jasmine.createSpyObj('_', ['findWhere'])
  })

  describe('when the time frame is falsy', function () {
    beforeEach(function () {
      timeFrames = [{ id: 60, name: 'Last Month' }, { id: 61, name: 'Last Quarter' }]
      timeFrame = timeFrames[0]
      wizardContainer.activeWizard.current.id = 14

      timeFrameProperty.timeFrame = null
      timeFrameProperty.timeFrames = timeFrames

      initialize()

      ctrl.$onInit()
    })

    it('should retrieve time frames and initialize the scope and property', function () {
      expect(ctrl).toBeDefined()

      expect(widgetTypeApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        widgetTypeId: 14,
        actionName: 'TimeFrames'
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
      expect(scope.timeFrames.length).toEqual(2)
      expect(scope.timeFrame.name).toEqual('Last Month')
    })
  })

  describe('when the time frames have not been retrieved', function () {
    beforeEach(function () {
      timeFrames = [{ id: 60, name: 'Last Month' }, { id: 61, name: 'Last Quarter' }]
      timeFrame = timeFrames[0]
      wizardContainer.activeWizard.current.id = 14

      timeFrameProperty.timeFrame = timeFrame
      timeFrameProperty.timeFrames = null

      initialize()

      ctrl.$onInit()
    })

    it('should retrieve time frames and initialize the scope and property', function () {
      expect(ctrl).toBeDefined()

      expect(widgetTypeApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        widgetTypeId: 14,
        actionName: 'TimeFrames'
      }))

      expect(resource.$promise.then).toHaveBeenCalled()

      expect(_.findWhere).toHaveBeenCalledWith(timeFrames, jasmine.objectContaining({
        id: timeFrame.id
      }))

      expect(scope.timeFrames.length).toEqual(2)
      expect(scope.timeFrame.name).toEqual('Last Month')
    })
  })

  describe('when the property is valid', function () {
    beforeEach(function () {
      timeFrames = [{ id: 60, name: 'Last Month' }, { id: 61, name: 'Last Quarter' }]
      timeFrame = timeFrames[0]
      wizardContainer.activeWizard.current.id = 14

      timeFrameProperty.timeFrame = timeFrame
      timeFrameProperty.timeFrames = timeFrames

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the scope from the property', function () {
      expect(ctrl).toBeDefined()

      expect(widgetTypeApi.get).not.toHaveBeenCalledWith()
      expect(resource.$promise.then).not.toHaveBeenCalled()
      expect(scope.timeFrames.length).toEqual(2)
      expect(scope.timeFrame.name).toEqual('Last Month')
    })
  })

  describe('when the resource throws', function () {
    beforeEach(function () {
      wizardContainer.activeWizard.current.id = 14

      initialize()

      var reason = jasmine.any(Object)
      resource = createResourceFake(null, reason)
      widgetTypeApi.get.and.returnValue(resource)

      ctrl.$onInit()
    })

    it('should send a message', function () {
      expect(ctrl).toBeDefined()

      expect(widgetTypeApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        widgetTypeId: 14,
        actionName: 'TimeFrames'
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
      expect(messages.addMessage).toHaveBeenCalled()
    })
  })

  function createResourceFake (result, reason) {
    var then = function (successCallback, errorCallback) {
      if (result) successCallback(result)
      else errorCallback(reason)
    }

    var promise = jasmine.createSpyObj('$promise', ['then'])
    promise.then.and.callFake(then)

    var resource = { $promise: promise }

    return resource
  }

  function initialize () {
    var injections = {
      $scope: scope,
      timeFrameProperty: timeFrameProperty,
      globalMessagesService: messages,
      widgetTypeApi: widgetTypeApi,
      wizardContainerService: wizardContainer,
      _: _
    }

    var bindings = {}

    ctrl = $componentController('fieldsTimeFrame', injections, bindings)

    _.findWhere.and.returnValue(timeFrame)
    result = { response: { timeFrames: timeFrames } }
    resource = createResourceFake(result)
    widgetTypeApi.get.and.returnValue(resource)
  }
})
