describe('field service site directive', function () {
  var serviceSiteProperty,
    scope,
    ivhTreeviewMgr,
    metricProperty,
    controller

  beforeEach(function () {
    metricProperty = jasmine.createSpyObj('metricProperty', ['reset'])
  })

  describe('search()', function () {
    beforeEach(function () {
      serviceSiteProperty = {
        serviceList: 0,
        serviceSelected: null
      }
      scope = {}
      ivhTreeviewMgr = {}
      metricProperty = {}
      var FieldServiceSite = FieldServiceSiteController[FieldServiceSiteController.length - 1]
      controller = new FieldServiceSite(serviceSiteProperty
          , scope
          , ivhTreeviewMgr
          , metricProperty)
    })

    it('search function to return true when the length is less than 2', function () {
      controller.siteSearch = 'a'
      var result = controller.search({siteName: 'zxc'})
      expect(result).toBe(true)
    })

    it('search function to return false when don\'t match ', function () {
      controller.siteSearch = 'Site A'
      var result = controller.search({siteName: 'Site B'})
      expect(result).toBe(false)
    })

    it('search function to return true when it matchs', function () {
      controller.siteSearch = 'Site A'
      var result = controller.search({siteName: 'Site A'})
      expect(result).toBe(true)
    })
  })

  describe('setServiceList()', function () {
    beforeEach(function () {
      serviceSiteProperty = {
        serviceList: 0,
        serviceSelected: {
          sites: [{disabled: true}]
        }
      }
      scope = {}
      ivhTreeviewMgr = {}
      metricProperty = {}
      var FieldServiceSite = FieldServiceSiteController[FieldServiceSiteController.length - 1]
      controller = new FieldServiceSite(serviceSiteProperty
          , scope
          , ivhTreeviewMgr
          , metricProperty)
    })

    it('disabled need to be false', function () {
      expect(serviceSiteProperty.serviceSelected.sites[0].disabled).toBe(false)
    })
  })

  it('setServiceList() with undefined service', function () {
    serviceSiteProperty = {serviceList: 0}
    scope = {}
    ivhTreeviewMgr = {}
    metricProperty = {}
    var FieldServiceSite = FieldServiceSiteController[FieldServiceSiteController.length - 1]
    expect(function () {
      controller = new FieldServiceSite(serviceSiteProperty
          , scope
          , ivhTreeviewMgr
          , metricProperty)
    }).not.toThrow()
  })

  describe('serviceChange()', function () {
    var sort = jasmine.createSpy()

    beforeEach(function () {
      serviceSiteProperty = {
        serviceList: 0,
        serviceSelected: {
          sites: [{siteName: 'Site 2'}, {siteName: 'Site 10'}]
        },
        sortBySiteName: sort
      }
      scope = {}
      ivhTreeviewMgr = {}
      var FieldServiceSite = FieldServiceSiteController[FieldServiceSiteController.length - 1]
      controller = new FieldServiceSite(serviceSiteProperty
          , scope
          , ivhTreeviewMgr
          , metricProperty)

      controller.enableAll = jasmine.createSpy('enableAll')
    })

    it('naturalSort has been called', function () {
      controller.serviceChange()
      expect(sort).toHaveBeenCalled()
    })
  })
})
