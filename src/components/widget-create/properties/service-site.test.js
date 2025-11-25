describe('field service site service', function () {
  var serviceSiteProperty
  var naturalSort
  var sort = jasmine.createSpy('sort')

  beforeEach(module('properties.serviceSite'))

  beforeEach(module(function ($provide) {
    naturalSort = jasmine.createSpy('naturalSort')
    naturalSort.and.returnValue(sort)
    $provide.value('$sessionStorage', {})
    $provide.value('naturalSort', naturalSort)
  }))

  beforeEach(inject(function ($injector) {
    serviceSiteProperty = $injector.get('serviceSiteProperty')
  }))

  it('should get only selected sites', function () {
    var site1 = {cssId: 1, selected: false, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: true, siteName: 'site 2'}

    serviceSiteProperty.serviceSelected = {
      sites: [site1, site2]
    }

    var selected = serviceSiteProperty.getSelectedSites()

    expect(selected.length).toBe(1)
    expect(selected[0]).toBe(site2.cssId)
  })

  it('should set the sites correctly', function () {
    var site1 = {cssId: 1, selected: false, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: false, siteName: 'site 2'}
    var sitesSelected = [1]

    serviceSiteProperty.serviceSelected = {sites: [site1, site2]}

    serviceSiteProperty.setSelectedSites(sitesSelected)

    expect(serviceSiteProperty.serviceSelected.sites[0].selected).toBe(true)
    expect(serviceSiteProperty.serviceSelected.sites[1].selected).toBe(false)
    expect(sort).toHaveBeenCalled()
  })

  it('should set the AllSites flag to false', function () {
    var site1 = {cssId: 1, selected: true, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: false, siteName: 'site 2'}

    serviceSiteProperty.serviceSelected = {
      sites: [site1, site2]
    }

    var result = serviceSiteProperty.getAllSitesFlag()

    expect(result).toBe(false)
  })

  it('should set the AllSites flag to true', function () {
    var site1 = {cssId: 1, selected: true, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: true, siteName: 'site 2'}

    serviceSiteProperty.serviceSelected = {
      sites: [site1, site2]
    }

    var result = serviceSiteProperty.getAllSitesFlag()

    expect(result).toBe(true)
  })

  it('should set the AllSites flag to false', function () {
    var site1 = {cssId: 1, selected: false, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: false, siteName: 'site 2'}

    serviceSiteProperty.serviceSelected = {
      sites: [site1, site2]
    }

    var result = serviceSiteProperty.getAllSitesFlag()

    expect(result).toBe(false)
  })

  it('should return aAllSites flag to false', function () {
    serviceSiteProperty.serviceSelected = null

    expect(function () { serviceSiteProperty.getAllSitesFlag() }).toThrowError('No service selected')
  })

  it('setAllSites()', function () {
    var site1 = {cssId: 1, selected: false, siteName: 'site 1'}
    var site2 = {cssId: 2, selected: false, siteName: 'site 2'}

    serviceSiteProperty.serviceSelected = {
      sites: [site1, site2]
    }

    serviceSiteProperty.setAllSites()

    expect(site1.selected).toBe(true)
    expect(site2.selected).toBe(true)
    expect(sort).toHaveBeenCalled()
  })

  it('setAllSites() with undefined', function () {
    serviceSiteProperty.serviceSelected = undefined
    expect(serviceSiteProperty.setAllSites).not.toThrow()
  })

  it('getSelectedSites() with undefined', function () {
    serviceSiteProperty.serviceSelected = undefined
    expect(serviceSiteProperty.setSelectedSites).not.toThrow()
  })
})
