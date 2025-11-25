angular.module('utilityModule.site', [])
.factory('siteService', ['$sessionStorage', function ($sessionStorage) {
  function getSites (widgetDetail) {
    var savedSites = getWidgetSites(widgetDetail)
    var permissions = getSitesWithPermission(widgetDetail.serviceIds[0])
    return _.union(permissions, savedSites)
  }

  function getWidgetSites (widgetDetail) {
    return widgetDetail.siteIds
  }

  function getSitesWithPermission (serviceId) {
    var permissions = _.where($sessionStorage.userProfile.services, {serviceId: serviceId})
    if (permissions.length === 0) {
      return []
    }
    permissions = permissions[0].sites
    permissions = _.map(permissions, function (p) { return p.cssId })
    return permissions
  }

  return {
    getSites: getSites,
    getWidgetSites: getWidgetSites,
    getSitesWithPermission: getSitesWithPermission
  }
}])
