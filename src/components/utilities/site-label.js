angular.module('siteLabelModule', ['utilityModule.site'])
.factory('siteLabel', ['siteService', function (siteService) {
  function extractSiteLabel (widgetDetail) {
    var sites = siteService.getSites(widgetDetail)
    if (widgetDetail.allSites && sites.length > 1) {
      return 'All Sites'
    } else {
      if (widgetDetail.sites.length !== 1) {
        return 'Multiple Sites'
      } else {
        return widgetDetail.sites[0].name.trim()
      }
    }
  }

  return {
    extractSiteLabel: extractSiteLabel
  }
}])
