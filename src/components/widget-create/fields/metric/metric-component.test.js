'use strict'

describe('fields.metric.component', function () {
  var $componentController
  var ctrl
  var scope
  var metricProperty
  var metricsUtility
  var surveyItemGroupProperty
  var surveyItemProperty
  var messages
  var metricApi
  var _
  var chainReturnValue
  var pluckReturnValue1
  var flattenReturnValue
  var pluckReturnValue2
  var uniqReturnValue
  var surveyItemTypeIds
  var metrics
  var result
  var resource
  var rejectReturnValue
  var getMetricReturnValue

  beforeEach(module('fields.metric.component'))

  beforeEach(inject(function (_$componentController_, $rootScope) {
    $componentController = _$componentController_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    metricProperty = {}
    surveyItemGroupProperty = {}
    surveyItemProperty = {
      surveyItemList: {
        pressGaneySurveyItems: null,
        cahpsSurveyItems: null
      }
    }
    metricProperty = jasmine.createSpyObj('metricProperty', ['getMetric'])
    metricsUtility = jasmine.createSpyObj('metricsUtility', ['isRank'])
    messages = jasmine.createSpyObj('messages', ['addMessage'])
    metricApi = jasmine.createSpyObj('metricApi', ['get'])
    _ = jasmine.createSpyObj('_', ['chain', 'findWhere', 'pluck', 'reject'])
    chainReturnValue = jasmine.createSpyObj('chainReturnValue', ['pluck'])
    pluckReturnValue1 = jasmine.createSpyObj('pluckReturnValue1', ['flatten'])
    flattenReturnValue = jasmine.createSpyObj('flattenReturnValue', ['pluck'])
    pluckReturnValue2 = jasmine.createSpyObj('pluckReturnValue2', ['uniq'])
    uniqReturnValue = jasmine.createSpyObj('uniqReturnValue', ['value'])
    _.chain.and.returnValue(chainReturnValue)
    chainReturnValue.pluck.and.returnValue(pluckReturnValue1)
    pluckReturnValue1.flatten.and.returnValue(flattenReturnValue)
    flattenReturnValue.pluck.and.returnValue(pluckReturnValue2)
    pluckReturnValue2.uniq.and.returnValue(uniqReturnValue)
  })

  describe('when the service changed and the survey item group is Press Ganey', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 1
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = 1
      surveyItemGroupProperty.serviceId = 15

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      metricProperty.surveyItemGroupId = null
      surveyItemGroupProperty.surveyItemGroupId = 1
      surveyItemProperty.surveyItemList.pressGaneySurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 1 },
            { surveyItemTypeId: 3 }
          ]
        }
      ]

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the property and scope attributes', function () {
      expect(ctrl).toBeDefined()

      expect(metricApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        surveyItemTypeIds: surveyItemTypeIds
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
      expect(_.reject).toHaveBeenCalledWith(metrics, metricsUtility.isRank)
      expect(metricProperty.metrics).toEqual(rejectReturnValue)
      expect(scope.metrics).toEqual(rejectReturnValue)
      expect(scope.metric).toEqual(getMetricReturnValue)
      expect(metricProperty.metric).toEqual(getMetricReturnValue)
    })
  })

  describe('when the survey item group changed to CAHPS', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 1
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = 2
      surveyItemGroupProperty.serviceId = 12

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      surveyItemProperty.surveyItemList.cahpsSurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 7 },
            { surveyItemTypeId: 9 }
          ]
        }
      ]

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the property and scope attributes', function () {
      expect(ctrl).toBeDefined()

      expect(metricApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        surveyItemTypeIds: surveyItemTypeIds
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
      expect(metricProperty.metrics).toEqual(rejectReturnValue)
      expect(metricProperty.metric).toEqual(getMetricReturnValue)
      expect(scope.metrics).toEqual(rejectReturnValue)
      expect(scope.metric).toEqual(getMetricReturnValue)
    })
  })

  describe('when the survey item group changed to Press Ganey and CAHPS', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 2
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = 3
      surveyItemGroupProperty.serviceId = 12

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      surveyItemProperty.surveyItemList.pressGaneySurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 1 },
            { surveyItemTypeId: 3 }
          ]
        }
      ]
      surveyItemProperty.surveyItemList.cahpsSurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 7 },
            { surveyItemTypeId: 9 }
          ]
        }
      ]

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the property and scope attributes', function () {
      expect(ctrl).toBeDefined()

      expect(metricApi.get).toHaveBeenCalledWith(jasmine.objectContaining({
        surveyItemTypeIds: surveyItemTypeIds
      }))

      expect(resource.$promise.then).toHaveBeenCalled()
      expect(metricProperty.metrics).toEqual(rejectReturnValue)
      expect(metricProperty.metric).toEqual(getMetricReturnValue)
      expect(scope.metrics).toEqual(rejectReturnValue)
      expect(scope.metric).toEqual(getMetricReturnValue)
    })
  })

  describe('when the metric API throws', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 2
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = 3
      surveyItemGroupProperty.serviceId = 12

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      surveyItemProperty.surveyItemList.pressGaneySurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 1 },
            { surveyItemTypeId: 3 }
          ]
        }
      ]
      surveyItemProperty.surveyItemList.cahpsSurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 7 },
            { surveyItemTypeId: 9 }
          ]
        }
      ]

      initialize()

      var reason = {}
      resource = createResourceFake(null, reason)
      metricApi.get.and.returnValue(resource)

      ctrl.$onInit()
    })

    it('should send a message', function () {
      expect(ctrl).toBeDefined()

      expect(messages.addMessage).toHaveBeenCalled()
    })
  })

  describe('when the survey item group is invalid', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 2
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = null
      surveyItemGroupProperty.serviceId = 12

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      initialize()

      ctrl.$onInit()
    })

    it('should initialize the property and scope attributes', function () {
      expect(ctrl).toBeDefined()

      expect(_.chain).toHaveBeenCalledWith(null)
    })
  })

  describe('when the survey item group ID and service have not changed', function () {
    beforeEach(function () {
      surveyItemTypeIds = [1, 3]
      metrics = [
        { metricId: 4, name: 'MeanScore', label: 'Mean Score', default: false },
        { metricId: 5, name: 'MeanRank', label: 'Mean Rank', default: false },
        { metricId: 1, name: 'TopBoxScore', label: 'Top Box Score', default: true },
        { metricId: 2, name: 'TopBoxRank', label: 'Top Box Rank', default: false }
      ]

      metricProperty.metric = metrics[2]
      metricProperty.metrics = [metrics[0], metrics[2]]
      metricProperty.surveyItemGroupId = 1
      metricProperty.serviceId = 12
      surveyItemGroupProperty.surveyItemGroupId = 1
      surveyItemGroupProperty.serviceId = 12

      rejectReturnValue = [metrics[0], metrics[2]]
      getMetricReturnValue = metrics[2]

      surveyItemProperty.surveyItemList.pressGaneySurveyItems = [
        {
          surveyItems: [
            { surveyItemTypeId: 1 },
            { surveyItemTypeId: 3 }
          ]
        }
      ]

      initialize()

      ctrl.$onInit()
    })

    it('should restore the scope attributes from the property', function () {
      expect(ctrl).toBeDefined()

      expect(scope.metrics).toEqual(metricProperty.metrics)
      expect(scope.metric).toEqual(metricProperty.metric)
      expect(metricApi.get).not.toHaveBeenCalled()
    })

    it('change should sync the property metric type with the scope', function () {
      expect(ctrl).toBeDefined()

      expect(scope.metrics).toEqual(metricProperty.metrics)
      expect(scope.metric).toEqual(metricProperty.metric)

      scope.metric = metrics[0]
      ctrl.change()

      expect(metricProperty.metric).toEqual(metrics[0])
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
      metricProperty: metricProperty,
      metrics: metricsUtility,
      surveyItemGroupProperty: surveyItemGroupProperty,
      surveyItemProperty: surveyItemProperty,
      globalMessagesService: messages,
      metricApi: metricApi,
      _: _
    }

    var bindings = {}

    ctrl = $componentController('fieldsMetric', injections, bindings)

    uniqReturnValue.value.and.returnValue(surveyItemTypeIds)
    _.reject.and.returnValue(rejectReturnValue)
    metricProperty.getMetric.and.returnValue(getMetricReturnValue)
    result = { response: metrics }
    resource = createResourceFake(result)
    metricApi.get.and.returnValue(resource)
  }
})
