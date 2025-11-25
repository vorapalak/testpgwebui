'use strict'

angular.module('properties.serviceSite', [])
.factory('serviceSiteProperty', ['$sessionStorage', 'naturalSort',

  function ($sessionStorage, naturalSort) {
    var serviceSiteProperty = {}
    var sort = naturalSort()

    serviceSiteProperty.reset = function () {
      serviceSiteProperty.serviceSelected = null
      serviceSiteProperty.serviceList = null
      serviceSiteProperty.serviceChanged = false
      serviceSiteProperty.serviceListOriginal = angular.copy($sessionStorage.userProfile.services)
      serviceSiteProperty.allSites = false
    }

    serviceSiteProperty.getSelectedSites = function () {
      var siteIdArray = []

      serviceSiteProperty.serviceSelected.sites.forEach(function (item) {
        if (item.selected) {
          siteIdArray.push(item.cssId)
        }
      })

      return siteIdArray
    }

    serviceSiteProperty.getAllSitesFlag = function () {
      serviceSiteProperty.allSites = false

      if (serviceSiteProperty.serviceSelected === null) {
        throw new Error('No service selected')
      }

      serviceSiteProperty.allSites = _.every(serviceSiteProperty.serviceSelected.sites,
      function (i) {
        if (i.selected) {
          return true
        }
      })

      return serviceSiteProperty.allSites
    }

    serviceSiteProperty.sortBySiteName = function (siteList) {
      return siteList.sort(function (a, b) {
        return sort(a.siteName, b.siteName)
      })
    }

    serviceSiteProperty.setSelectedSites = function (sites) {
      serviceSiteProperty.allSites = false
      if (hasSites()) {
        serviceSiteProperty.serviceSelected.sites =
        serviceSiteProperty.sortBySiteName(serviceSiteProperty.serviceSelected.sites)
        serviceSiteProperty.serviceSelected.sites.forEach(function (item) {
          item.selected = _.find(sites, function (num) { return num == item.cssId }) > 0
        })
      }
    }

    serviceSiteProperty.setAllSites = function () {
      serviceSiteProperty.allSites = true
      if (hasSites()) {
        serviceSiteProperty.serviceSelected.sites =
        serviceSiteProperty.sortBySiteName(serviceSiteProperty.serviceSelected.sites)
        serviceSiteProperty.serviceSelected.sites.forEach(function (item) {
          item.selected = true
        })
      }
    }

    function hasSites () {
      return serviceSiteProperty.serviceSelected !== undefined &&
      serviceSiteProperty.serviceSelected.sites.length > 0
    }

    return serviceSiteProperty
  }])
