'use strict'

var FieldServiceSiteController = ['serviceSiteProperty',
  '$scope',
  'ivhTreeviewMgr',
  'metricProperty',
  function (serviceSiteProperty
           , $scope
           , ivhTreeviewMgr
           , metricProperty) {
    var fieldVm = this
    fieldVm.siteSearch = ''

    fieldVm.setServiceList = function () {
      fieldVm.serviceList = serviceSiteProperty.serviceList ||
        serviceSiteProperty.serviceListOriginal
      fieldVm.serviceSelected = serviceSiteProperty.serviceSelected
      serviceSiteProperty.serviceChanged = false
      if (fieldVm.serviceSelected !== null && fieldVm.serviceSelected !== undefined) {
        fieldVm.enableAll(fieldVm.serviceSelected.sites)
      }
    }

    fieldVm.checkChanged = function () {
      saveAllSitesDeSelected()
    }

    fieldVm.selectAllCta = function (ivhModel) {
      ivhTreeviewMgr.selectAll(ivhModel)
    }

    fieldVm.deSelectAllCta = function (ivhModel) {
      ivhTreeviewMgr.deselectAll(ivhModel)
    }

    fieldVm.serviceChange = function () {
      serviceSiteProperty.serviceChanged = true
      saveService()
    }

    fieldVm.search = function (site) {
      var search = fieldVm.siteSearch.toLowerCase()
      if (search.length < 2) return true
      var name = site.siteName.toLowerCase()
      return name.indexOf(search) !== -1
    }

    function saveService () {
      serviceSiteProperty.serviceSelected = fieldVm.serviceSelected
      serviceSiteProperty.serviceList = fieldVm.serviceList

      fieldVm.serviceSelected.sites = serviceSiteProperty.sortBySiteName(fieldVm.serviceSelected.sites)
      fieldVm.enableAll(fieldVm.serviceSelected.sites)

      metricProperty.reset()
    }

    function saveAllSitesDeSelected () {
      serviceSiteProperty.allSitesDeSelected = isAllSitesDeSelected()
    }

    function isAllSitesDeSelected () {
      var allSitesDeSelected = true

      if (fieldVm.serviceSelected && fieldVm.serviceSelected.sites) {
        allSitesDeSelected = fieldVm.serviceSelected.sites.every(function (site) {
          return (site.selected === false)
        })
      }

      return allSitesDeSelected
    }

    fieldVm.enableAll = function (collectionArray) {
      collectionArray.forEach(function (siteItem) {
        siteItem.disabled = false
      })
    }
    fieldVm.setServiceList()
  }]

fieldServiceSiteModule.directive('fieldServiceSite', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget-create/fields/field-service-site/field-service-site.html',
    scope: {},
    controller: FieldServiceSiteController,
    controllerAs: 'fieldVm',
    bindToController: true
  }
}])
