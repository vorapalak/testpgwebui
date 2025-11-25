describe('Site service', function () {
  var service = {}
  var $sessionStorage

  beforeEach(module('utilityModule.site'))

  beforeEach(module(function ($provide) {
    $sessionStorage = {
      userProfile: {
        services: [{
          serviceId: 1,
          sites: [{cssId: 1}, {cssId: 2}]
        }]
      }
    }
    $provide.value('$sessionStorage', $sessionStorage)
  }))

  beforeEach(inject(function ($injector) {
    service = $injector.get('siteService')
  }))

  describe('getSites()', function () {
    it('return saved sites and sites with permission', function () {
      var widgetDetail = {siteIds: [3], serviceIds: [1]}
      var result = service.getSites(widgetDetail)
      expect(result).toEqual([1, 2, 3])
    })
    it('return saved sites only', function () {
      var widgetDetail = {siteIds: [3], serviceIds: [2]}
      var result = service.getSites(widgetDetail)
      expect(result).toEqual([3])
    })
  })

  describe('getWidgetSites()', function () {
    it('return sites from widgetDetail', function () {
      var widgetDetail = {siteIds: [1, 2]}
      var result = service.getWidgetSites(widgetDetail)
      expect(result).toBe(widgetDetail.siteIds)
    })
  })

  describe('getSitesWithPermission()', function () {
    it('no permission for one service', function () {
      var result = service.getSitesWithPermission(2)
      expect(result).toEqual([])
    })

    it('return sites from sessionStorage', function () {
      var result = service.getSitesWithPermission(1)
      expect(result).toEqual([1, 2])
    })
  })
})
