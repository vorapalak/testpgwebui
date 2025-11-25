'use strict'

describe('fields.surveyItemGroup.component', function () {
  var $componentController
  var ctrl
  var scope
  var messages
  var serviceApi
  var serviceSiteProperty
  var surveyItemGroupProperty
  var surveyItemProperty
  var surveyItemList

  beforeEach(module('fields.surveyItemGroup.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    messages = jasmine.createSpyObj('messages', ['addMessage'])
    serviceApi = jasmine.createSpyObj('serviceApi', ['getSurveyItems'])
    serviceSiteProperty = { serviceSelected: { serviceId: null } }
    surveyItemGroupProperty = jasmine.createSpyObj('surveyItemGroupProperty', ['setSurveyItemGroupId'])
    surveyItemProperty = {}
  })

  describe('when the property service is falsy and the selected service has Press Ganey survey items only', function () {
    beforeEach(function () {
      surveyItemGroupProperty.surveyItemGroupId = 1
      serviceSiteProperty.serviceSelected.serviceId = 12
      surveyItemGroupProperty.serviceId = null
      surveyItemProperty.surveyItemList = { serviceId: null }

      surveyItemList = {
        pressGaneySurveyItems: [{}],
        cahpsSurveyItems: []
      }

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the scope and property attributes and show Press Ganey checked', function () {
      expect(ctrl).toBeDefined()

      expect(scope.showPressGaney).toBe(true)
      expect(scope.showCahps).toBe(false)
      expect(scope.pressGaneyChecked).toBe(true)
      expect(scope.cahpsChecked).toBe(false)

      expect(surveyItemGroupProperty.serviceId).toEqual(12)
      expect(surveyItemGroupProperty.setSurveyItemGroupId).toHaveBeenCalledWith(true, false)
    })
  })

  describe('when the service changed and the selected service has CAHPS survey items only', function () {
    beforeEach(function () {
      serviceSiteProperty.serviceSelected.serviceId = 12
      surveyItemGroupProperty.serviceId = 15
      surveyItemProperty.surveyItemList = { serviceId: 15 }

      surveyItemList = {
        pressGaneySurveyItems: [],
        cahpsSurveyItems: [{}]
      }

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the scope and property attributes and show CAHPS checked', function () {
      expect(ctrl).toBeDefined()

      expect(scope.showPressGaney).toBe(false)
      expect(scope.showCahps).toBe(true)
      expect(scope.pressGaneyChecked).toBe(false)
      expect(scope.cahpsChecked).toBe(true)

      expect(surveyItemGroupProperty.serviceId).toEqual(12)
      expect(surveyItemGroupProperty.setSurveyItemGroupId).toHaveBeenCalledWith(false, true)
    })
  })

  describe('when the service changed and the selected service has both Press Ganey and CAHPS survey items', function () {
    beforeEach(function () {
      serviceSiteProperty.serviceSelected.serviceId = 12
      surveyItemGroupProperty.serviceId = 15
      surveyItemProperty.surveyItemList = { serviceId: 15 }

      surveyItemList = {
        pressGaneySurveyItems: [{}],
        cahpsSurveyItems: [{}]
      }

      initialize()

      ctrl.$onInit()
    })

    it('should show both options checked', function () {
      expect(ctrl).toBeDefined()

      expect(scope.showPressGaney).toBe(true)
      expect(scope.showCahps).toBe(true)
      expect(scope.pressGaneyChecked).toBe(true)
      expect(scope.cahpsChecked).toBe(true)

      expect(surveyItemGroupProperty.serviceId).toEqual(12)
      expect(surveyItemGroupProperty.setSurveyItemGroupId).toHaveBeenCalledWith(true, true)
    })
  })

  describe('when the survey item group property is valid but the survey item property is invalid', function () {
    beforeEach(function () {
      surveyItemGroupProperty.surveyItemGroupId = 3
      serviceSiteProperty.serviceSelected.serviceId = 12
      surveyItemGroupProperty.serviceId = 12
      surveyItemProperty.surveyItemList = { serviceId: 15 }

      surveyItemList = {
        pressGaneySurveyItems: [{}],
        cahpsSurveyItems: [{}]
      }

      initialize()

      ctrl.$onInit()
    })

    it('should show both options checked', function () {
      expect(ctrl).toBeDefined()

      expect(scope.showPressGaney).toBe(true)
      expect(scope.showCahps).toBe(true)
      expect(scope.pressGaneyChecked).toBe(true)
      expect(scope.cahpsChecked).toBe(true)

      expect(surveyItemGroupProperty.serviceId).toEqual(12)
      expect(surveyItemGroupProperty.surveyItemGroupId).toEqual(3)
      expect(surveyItemGroupProperty.setSurveyItemGroupId).not.toHaveBeenCalledWith()
    })
  })

  describe('when the service has not changed', function () {
    beforeEach(function () {
      serviceSiteProperty.serviceSelected.serviceId = 12
      surveyItemGroupProperty.serviceId = 12
      surveyItemProperty.surveyItemList = { serviceId: 12 }
    })

    describe('when the survey item group is Press Ganey', function () {
      beforeEach(function () {
        surveyItemProperty.surveyItemList.pressGaneySurveyItems = [{}]
        surveyItemProperty.surveyItemList.cahpsSurveyItems = []
        surveyItemGroupProperty.surveyItemGroupId = 1

        initialize()

        ctrl.$onInit()
      })

      it('should restore the scope attributes from the property', function () {
        expect(scope.showPressGaney).toBe(true)
        expect(scope.showCahps).toBe(false)
        expect(scope.pressGaneyChecked).toBe(true)
        expect(scope.cahpsChecked).toBe(false)
      })
    })

    describe('when the survey item group is CAHPS', function () {
      beforeEach(function () {
        surveyItemProperty.surveyItemList.pressGaneySurveyItems = []
        surveyItemProperty.surveyItemList.cahpsSurveyItems = [{}]
        surveyItemGroupProperty.surveyItemGroupId = 2

        initialize()

        ctrl.$onInit()
      })

      it('should restore the scope attributes from the property', function () {
        expect(scope.showPressGaney).toBe(false)
        expect(scope.showCahps).toBe(true)
        expect(scope.pressGaneyChecked).toBe(false)
        expect(scope.cahpsChecked).toBe(true)
      })
    })

    describe('when the survey item group is Press Ganey and CAHPS', function () {
      beforeEach(function () {
        surveyItemProperty.surveyItemList.pressGaneySurveyItems = [{}]
        surveyItemProperty.surveyItemList.cahpsSurveyItems = [{}]
        surveyItemGroupProperty.surveyItemGroupId = 3

        initialize()

        ctrl.$onInit()
      })

      it('should restore the scope attributes from the property', function () {
        expect(scope.showPressGaney).toBe(true)
        expect(scope.showCahps).toBe(true)
        expect(scope.pressGaneyChecked).toBe(true)
        expect(scope.cahpsChecked).toBe(true)
      })

      it('change should sync the property with the scope', function () {
        expect(surveyItemGroupProperty.setSurveyItemGroupId).not.toHaveBeenCalled()
        expect(scope.pressGaneyChecked).toBe(true)
        expect(scope.cahpsChecked).toBe(true)

        scope.pressGaneyChecked = false
        scope.cahpsChecked = true

        ctrl.change()

        expect(surveyItemGroupProperty.setSurveyItemGroupId).toHaveBeenCalledWith(false, true)
      })
    })
  })

  describe('when the service API throws', function () {
    beforeEach(function () {
      serviceSiteProperty.serviceSelected.serviceId = 15
      surveyItemGroupProperty.serviceId = 15
      surveyItemProperty.surveyItemList = { serviceId: 15 }

      surveyItemList = {
        pressGaneySurveyItems: [{}],
        cahpsSurveyItems: [{}]
      }

      initialize()

      var reason = {}
      var resource = createResourceFake(null, reason)
      serviceApi.getSurveyItems.and.returnValue(resource)
    })

    it('should send a message', function () {
      expect(messages.addMessage).not.toHaveBeenCalled()

      ctrl.$onInit()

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
      globalMessagesService: messages,
      serviceApi: serviceApi,
      serviceSiteProperty: serviceSiteProperty,
      surveyItemGroupProperty: surveyItemGroupProperty,
      surveyItemProperty: surveyItemProperty
    }

    var bindings = {}

    ctrl = $componentController('fieldsSurveyItemGroup', injections, bindings)

    var result = { response: surveyItemList }
    var resource = createResourceFake(result)
    serviceApi.getSurveyItems.and.returnValue(resource)
  }
})
