describe('Site label service', function () {
  var service = {}
  var siteService

  beforeEach(module('siteLabelModule'))

  beforeEach(module(function ($provide) {
    /*
    $sessionStorage = {
      userProfile: {
        services: [
          {serviceId: 1}
        ]
      }
    }
    */
    siteService = jasmine.createSpyObj('site', ['getSites'])
    $provide.value('siteService', siteService)
  }))

  beforeEach(inject(function ($injector) {
    service = $injector.get('siteLabel')
  }))

  it('All sites label', function () {
    var detail = {
      serviceIds: [1],
      allSites: true,
      siteIds: [1, 2],
      sites: [
        {name: 'site 1'},
        {name: 'site 2'}
      ]
    }
    siteService.getSites.and.returnValue([1, 2])
    var result = service.extractSiteLabel(detail)

    expect(result).toBe('All Sites')
  })

  it('Multiple sites label', function () {
    var detail = {
      serviceIds: [1],
      allSites: false,
      siteIds: [1, 2],
      sites: [
        {name: 'site 1'},
        {name: 'site 2'}
      ]
    }
    siteService.getSites.and.returnValue([1, 2])
    var result = service.extractSiteLabel(detail)

    expect(result).toBe('Multiple Sites')
  })

  it('One site label', function () {
    var detail = {
      serviceIds: [1],
      allSites: false,
      siteIds: [1],
      sites: [{name: 'site 1'}]
    }
    siteService.getSites.and.returnValue([1, 2])
    var result = service.extractSiteLabel(detail)

    expect(result).toBe(detail.sites[0].name)
  })

  it('One site label with all sites true', function () {
    var detail = {
      serviceIds: [1],
      allSites: true,
      siteIds: [1],
      sites: [{name: 'site 1'}]
    }
    siteService.getSites.and.returnValue([1])
    var result = service.extractSiteLabel(detail)

    expect(result).toBe(detail.sites[0].name)
  })
})
