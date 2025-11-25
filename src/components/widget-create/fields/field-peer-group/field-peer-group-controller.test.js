describe('field peergroup controller', function () {
  var peerGroupService
  var $scope
  var peergroupApi
  var serviceSiteProperty
  var metricProperty
  var _
  var metricHelper
  var naturalSort
  var $controller
  var watchCallbackMetricService
  var watchCallbackPeerGroupService
  var wizardFooterService

  beforeEach(module('fieldPeerGroupModule.controller'))

  beforeEach(inject(function (_$controller_) {
    $controller = _$controller_
  }))

  beforeEach(function(){
    peerGroupService = jasmine.createSpyObj('peergroupservice', [''])
    $scope = jasmine.createSpyObj('scope', ['$watch'])
    peergroupApi = jasmine.createSpyObj('peergroupapi', ['queryByCss'])
    serviceSiteProperty = jasmine.createSpyObj('siteService', ['getSelectedSites'])
    metricProperty = jasmine.createSpyObj('metricProperty', ['getMetric'])
    _ = jasmine.createSpyObj('_', ['find'])
    metricHelper = jasmine.createSpyObj('metricHelper', ['isRank'])
    naturalSort = jasmine.createSpy()
    wizardFooterService = {}
  })

    beforeEach(function () {
    $scope.$watch.and.callFake(function (name, callback) {
      if (name === 'fieldVm.metricProperty') {
        watchCallbackMetricService = callback
      } else {
        watchCallbackPeerGroupService = callback
      }
    })
  })

  describe('setPeerGroup()', function () {
    it('it should not call find when it is null', function () {
      peerGroupService.peerGroupSelected = null
      peerGroupService.peerGroupList = null
      controller()
      expect(_.find).not.toHaveBeenCalled()
    })

    it('should set fieldVm', function () {
      var pg = {id: 1}
      peerGroupService.peerGroupSelected = pg
      peerGroupService.peerGroupList = [pg]
      _.find.and.returnValue(pg)
      var ctrl = controller()
      expect(ctrl.peerGroupSelected).toBe(pg)
    })
  })

  describe('savePeerGroup()', function () {
    it('should save on service', function () {
      var ctrl = controller()
      ctrl.peerGroupList = [1]
      ctrl.peerGroupSelected = 1
      ctrl.savePeerGroup()
      expect(peerGroupService.peerGroupSelected).toBe(ctrl.peerGroupSelected)
      expect(peerGroupService.peerGroupList).toBe(ctrl.peerGroupList)
    })
  })

  describe('loadField()', function () {
    it('metric is null', function () {
      metricProperty.getMetric.and.returnValue(null)
      var ctrl = controller()
      watchCallbackMetricService()
      expect(metricProperty.getMetric).toHaveBeenCalled()
      expect(ctrl.peerGroupSelected.id).toBe(0)
    })
    it('metric is score', function () {
      metricProperty.getMetric.and.returnValue({})
      metricHelper.isRank.and.returnValue(false)
      var ctrl = controller()
      ctrl.peerGroupList = [1]
      ctrl.peerGroupSelected = 1
      watchCallbackMetricService()
      expect(metricProperty.getMetric).toHaveBeenCalled()
      expect(metricHelper.isRank).toHaveBeenCalled()
      expect(ctrl.peerGroupSelected.id).toBe(0)
      expect(wizardFooterService.createShow).toBe(true)
      expect(wizardFooterService.nextShow).toBe(true)
    })
    it('metric is rank', function () {
      var thenCallback
      var data = [1]
      serviceSiteProperty.serviceSelected = {serviceId: 1}
      metricProperty.getMetric.and.returnValue({})
      metricHelper.isRank.and.returnValue(true)
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (callback) {
            thenCallback = callback
          }
        }
      })
      var ctrl = controller()
      watchCallbackMetricService()
      thenCallback(data)
      expect(naturalSort).toHaveBeenCalled()
      expect(peergroupApi.queryByCss).toHaveBeenCalled()
      expect(ctrl.peerGroupList).toBe(data)
    })
    it('metric is rank and peerGroupList length is greater than 0', function () {
      var thenCallback
      var data = [1]
      serviceSiteProperty.serviceSelected = {serviceId: 1}
      metricProperty.getMetric.and.returnValue({})
      metricHelper.isRank.and.returnValue(true)
      var ctrl = controller()
      var pg = {id: 1}
      peerGroupService.peerGroupSelected = pg
      peerGroupService.peerGroupList = [pg]
      _.find.and.returnValue(pg)
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (callback) {
            thenCallback = callback
          }
        }
      })
      watchCallbackMetricService()
      metricHelper.isRank.and.returnValue(true)
      thenCallback(data)
      expect(naturalSort).toHaveBeenCalled()
      expect(peergroupApi.queryByCss).toHaveBeenCalled()
      expect(ctrl.peerGroupList).toBe(data)
      expect(wizardFooterService.createShow).toBe(true)
      expect(wizardFooterService.nextShow).toBe(true)
    })
    it('metric is rank and peerGroupList is not populated', function () {
      var thenCallback
      var data = []
      var expectedData = [{ id: -1, label: 'Peer Groups Not Set Up' }]
      serviceSiteProperty.serviceSelected = {serviceId: 1}
      peerGroupService.peerGroupSelected = -1
      metricProperty.getMetric.and.returnValue({})
      metricHelper.isRank.and.returnValue(true)
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (callback) {
            thenCallback = callback
          }
        }
      })
      var ctrl = controller()
      watchCallbackMetricService()
      metricHelper.isRank.and.returnValue(true)
      thenCallback(data)
      expect(naturalSort).toHaveBeenCalled()
      expect(peergroupApi.queryByCss).toHaveBeenCalled()
      expect(ctrl.peerGroupList).toEqual(expectedData)
      expect(ctrl.isEnabled).toBe(false)
    })
  })

  describe('enableNextStepOrCreation()', function () {
    beforeEach(function () {
      peerGroupService.peerGroupSelected = null
      peerGroupService.peerGroupList = null
      controller()
      metricProperty.getMetric.and.returnValue({})
      metricHelper.isRank.and.returnValue(false)

    })
     it('peerGroupSelected is null', function () {
       peerGroupService.peerGroupSelected = null
       watchCallbackPeerGroupService()
       expect(wizardFooterService.createShow).toBe(false)
       expect(wizardFooterService.nextShow).toBe(false)
  })
    it('peerGroupSelected is different than null', function () {
      peerGroupService.peerGroupSelected = 0
      watchCallbackPeerGroupService()
      expect(wizardFooterService.createShow).toBe(false)
      expect(wizardFooterService.nextShow).toBe(false)
    })
  })

  describe('enableNextStepOrCreation() when is Rank', function () {
    beforeEach(function () {
      metricProperty.getMetric.and.returnValue({metrics: [{name: 'MeanRank'}], metric: {name: 'MeanRank', metricId: 5}})
      metricHelper.isRank.and.returnValue(true)
    })
    it('peerGroupSelected is Not Applicable', function () {
      var ctrl = controller()
      ctrl.peerGroupList = []
      ctrl.peerGroupSelected = peerGroupService.peerGroupSelected = { id: 0, label: 'Not Applicable' }
      watchCallbackPeerGroupService()
      expect(wizardFooterService.createShow).toBe(false)
      expect(wizardFooterService.nextShow).toBe(false)
    })
    it('peerGroupSelected is Peer Groups Not Set Up', function () {
      var ctrl = controller()
      ctrl.peerGroupList = []
      peerGroupService.peerGroupSelected = { id: -1, label: 'Peer Groups Not Set Up' }
      watchCallbackPeerGroupService()
      expect(wizardFooterService.createShow).toBe(false)
      expect(wizardFooterService.nextShow).toBe(false)
    })
  })

  describe ('getPeerGroup()', function(){
    it('when saved metric changes to Score returned peerGroupList value Not Applicabe', function () {
      var thenCallback
      var data = [1]
      var mockedMetrics = {metrics: [{name: 'TopBoxScore'}], metric: {name: 'TopBoxScore', metricId: 1}}
      var expectedData = [{ id: 0, label: 'Not Applicable' }]
      serviceSiteProperty.serviceSelected = {serviceId: 1}
      peerGroupService.peerGroupSelected = -1
      metricProperty.getMetric.and.returnValue(mockedMetrics)
      metricHelper.isRank.and.returnValue(true)
      peergroupApi.queryByCss.and.returnValue({
        $promise: {
          then: function (callback) {
            thenCallback = callback
          }
        }
      })
      var ctrl = controller()
      watchCallbackMetricService()
      metricHelper.isRank.and.returnValue(false)
      thenCallback(data)
      expect(naturalSort).toHaveBeenCalled()
      expect(peergroupApi.queryByCss).toHaveBeenCalled()
      expect(ctrl.peerGroupList).toEqual(expectedData)
      expect(ctrl.isEnabled).toBe(false)
    })
   })

  function controller () {
    return new $controller('fieldPeerGroupController', {
      fieldPeerGroupService: peerGroupService,
      $scope: $scope,
      peergroupApi: peergroupApi,
      serviceSiteProperty: serviceSiteProperty,
      metricProperty: metricProperty,
      _: _,
      metrics: metricHelper,
      naturalSort: naturalSort,
      wizardFooterService: wizardFooterService})
  }
})
