'use strict'

angular.module('fieldPeerGroupModule.controller', [
  'utilityModule.arrays',
  'utilityModule.metrics',
  'utilityModule.naturalSort',
  'wizardFooterModule'])
.controller('fieldPeerGroupController', ['fieldPeerGroupService',
  '$scope',
  'peergroupApi',
  'serviceSiteProperty',
  'metricProperty',
  '_',
  'metrics',
  'naturalSort',
  'wizardFooterService',
  function (peerGroupService,
  $scope,
  peergroupApi,
  serviceSiteProperty,
  metricProperty,
  _,
  metricHelper,
  naturalSort,
  wizardFooterService) {
    var fieldVm = this
    fieldVm.isEnabled = true
    setPeerGroup()
    var sort = naturalSort()
    fieldVm.metricProperty = metricProperty
    $scope.$watch('fieldVm.metricProperty', function () {
      loadField()
    }, true)

    fieldVm.peerGroupService = peerGroupService
    const peerGroupNotApplicable = { id: 0, label: 'Not Applicable' }
    const peerGroupNotSetUp = {id: -1, label: 'Peer Groups Not Set Up'}

    $scope.$watch('fieldVm.peerGroupService', function () {
      validateNextStepOrCreation()
    }, true)

    function loadField () {
      fieldVm.isEnabled = metricIsRank()
      validateNextStepOrCreation()
      if (fieldVm.isEnabled) {
        getPeerGroup()
      } else {
        setDefaultPeerGroup(peerGroupNotApplicable)
      }
    }

    function setPeerGroup () {
      if (peerGroupService.peerGroupSelected !== null) {
        fieldVm.peerGroupList = peerGroupService.peerGroupList
        fieldVm.peerGroupSelected = _.find(fieldVm.peerGroupList,
        function (obj) {
          return peerGroupService.peerGroupSelected.id === obj.id
        })
      }
    }

    function getPeerGroup () {
      peergroupApi.queryByCss({
        'ServiceId': serviceSiteProperty.serviceSelected.serviceId,
        'CssIds': serviceSiteProperty.getSelectedSites()
      }).$promise.then(function (data) {

        fieldVm.isEnabled = metricIsRank()
        if (fieldVm.isEnabled) {
          fieldVm.peerGroupList = data.sort(sortPeerGroup)
          peerGroupService.peerGroupList = fieldVm.peerGroupList
          data.length ? setPeerGroup() : setPeerGroupNotSetup(peerGroupNotSetUp)
        }
        else{
          setDefaultPeerGroup(peerGroupNotApplicable)
        }
        validateNextStepOrCreation()
      })
    }

    function sortPeerGroup (a, b) {
      return sort(a.label, b.label)
    }

    function setPeerGroupNotSetup(peerGroupNotSetUp)
    {
      fieldVm.isEnabled = false
      setDefaultPeerGroup(peerGroupNotSetUp)
    }

    function setDefaultPeerGroup (pg) {
      fieldVm.peerGroupList = [pg]
      fieldVm.peerGroupSelected = pg
      if (validateFields()) {
        fieldVm.savePeerGroup()
      }
    }

    function validateNextStepOrCreation () {
      enableNextStepOrCreation(validateFields())
    }

    function enableNextStepOrCreation (show) {
      wizardFooterService.createShow = show
      wizardFooterService.nextShow = wizardFooterService.createShow
    }

    function metricIsRank () {
      var metric = fieldVm.metricProperty.getMetric()
      return metric !== null && metricHelper.isRank(metric)
    }
    function validateFields () {
      return Boolean(fieldVm.metricProperty.getMetric() && fieldVm.peerGroupSelected && peerGroupFieldIsValid())
    }

    function peerGroupFieldIsValid () {
      if (!metricIsRank()) {
        return true
      }
      var peergroupField = fieldVm.peerGroupSelected
      return Boolean(peergroupField && fieldVm.peerGroupList.length) && [peerGroupNotApplicable, peerGroupNotSetUp].every(function (item) {
        return peergroupField.id !== item.id
      })
    }

    fieldVm.savePeerGroup = function () {
      peerGroupService.peerGroupList = fieldVm.peerGroupList
      peerGroupService.peerGroupSelected = fieldVm.peerGroupSelected
    }
  }])
