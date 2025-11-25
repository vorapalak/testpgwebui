describe('PxUnitPerfScentService', function () {
  var spy = jasmine.createSpy
  var service
  var q = spy()
  var sessionStorage = { accountSelected: {} }
  var peergroupApi = jasmine.createSpyObj('peergroupApi', ['queryByCss'])
  var magnetServiceApi = jasmine.createSpyObj('magnetServiceApi', ['getPxDashboardWidgetCategories'])
  var siteService = { getSitesWithPermission: spy() }
  var defaultObjectPrepared = {
    'widgetTypeId': 0,
    'service': {},
    'benchmark': {},
    'units': [],
    'category': {},
    'surveyItem': {},
    'dateType': 0,
    'dateTypeLabel': '',
    'breakoutType': ''
  }

  beforeEach(module('pxUnitPerfScentModule.service'))
  beforeEach(module(function ($provide) {
    $provide.value('$sessionStorage', sessionStorage)
    $provide.value('peergroupApi', peergroupApi)
    $provide.value('magnetServiceApi', magnetServiceApi)
    $provide.value('siteService', siteService)
    $provide.value('$q', q)
  }))
  beforeEach(inject(function (pxUnitPerfScentService) {
    service = pxUnitPerfScentService
  }))

  describe('resetSelection()', function () {
    it('should reset attributes', function () {
      service.prevServiceSelected = { id: 1, name: 'Med Practice' }
      service.prevBenchmarkSelected = { id: 1, name: 'All PG DB' }
      service.prevUnitSelected = [{ id: 1, name: 'Sacred Heart' }, { id: 2, name: 'Good Shepherd' }]
      service.prevCategorySelected = { id: 1, name: 'Pain' }
      service.prevSurveyItemSelected = { id: 1, name: 'Question 0' }
      service.prevUnitList = [{ id: 3, name: 'Red Cross' }, { id: 4, name: 'Blue Cross' }]
      service.pxUnitPerfScentWidgetObjectPrepared = {
        'widgetTypeId': 6,
        'service': { id: 2, name: 'Ambulatory' },
        'benchmark': { id: 2, name: 'NW Region' },
        'units': [{ id: 2, name: 'Unit A' }, { id: 3, name: 'Unit B' }],
        'category': { id: 3, name: 'Category A' },
        'surveyItem': { id: 2, name: 'Question 1' },
        'breakoutType': {id: 1, name: 'Unit'}
      }
      service.resetSelection()
      expect(service.prevBenchmarkSelected).toBe(null)
      expect(service.prevSurveyItemSelected).toBe(null)
      expect(service.prevUnitSelected).toBe(null)
      expect(service.prevCategorySelected).toBe(null)
      expect(service.prevServiceSelected).toBe(null)
      expect(service.prevUnitList).toBe(null)
      expect(service.pxUnitPerfScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
    })
  })

  describe('getDefaultById()', function () {
    it('should return default selected', function () {
      var data = [{ id: 3, name: 'Red Cross' }, { id: 4, name: 'Blue Cross' }]
      var idToSearch = 4
      var defaultSelected = service.getDefaultById(data, idToSearch)
      expect(defaultSelected).toEqual(data[1])
    })
  })

  describe('getServices()', function () {
    it('should sort service list', function () {
      var data = [{ id: 1, name: 'Med Practice' }, { id: 2, name: 'Ambulatory' }, { id: 3, name: 'Some Service' }, { id: 4, name: 'Clinical' }]
      var compareData = [{ id: 2, name: 'Ambulatory' }, { id: 4, name: 'Clinical' }, { id: 1, name: 'Med Practice' }, { id: 3, name: 'Some Service' }]
      var sortedServices = service.getServices(data)
      expect(sortedServices).toEqual(compareData)
    })
  })
})
