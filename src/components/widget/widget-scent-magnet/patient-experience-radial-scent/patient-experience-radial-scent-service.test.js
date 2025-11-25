describe('pxRadialScentService', function () {
  var spy = jasmine.createSpy
  var target
  var defaultObjectPrepared = {
    'widgetTypeId': 0,
    'timeStart': {},
    'timeEnd': {},
    'magnetCustom': 'custom',
    'dateTypeSelected': 'recDate',
    'fullDateLabel': '',
    'servicesSelected': []
  }

  var npsExportTimeframeApi = {}
  var pxExportFormHelper = {
    getQuarterYear: spy()
  }

  pxExportFormHelper.getQuarterYear.and.returnValue({})

  beforeEach(module('pxRadialScentModule.service'))
  beforeEach(module(function ($provide) {
    $provide.value('npsExportTimeframeApi', npsExportTimeframeApi)
    $provide.value('pxExportFormHelper', pxExportFormHelper)

  }))
  beforeEach(inject(function (pxRadialScentService) {
    target = pxRadialScentService
  }))

  describe('the pxRadialScentWidgetObjectPrepared should be reset with defaultValue', function () {
    beforeEach(function () {
      target.pxRadialScentWidgetObjectPrepared.widgetTypeId = 999
      target.pxRadialScentWidgetObjectPrepared.timeStart = { year: '2016' }
      target.pxRadialScentWidgetObjectPrepared.timeEnd = { year: '2018' }
      target.pxRadialScentWidgetObjectPrepared.magnetCustom = "magnet"
      target.pxRadialScentWidgetObjectPrepared.fullDateLabel = 'Received Date'
      target.pxRadialScentWidgetObjectPrepared.servicesSelected = [{ "serviceId": 1, "serviceName": "sname", "breakdownType": 1, "peerGroupId": 1, "benchmarkName": "bname" }]
      target.resetSelection()
    })
    it('the pxRadialScentWidgetObjectPrepared should be reset', function () {
      expect(target.pxRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
    })
  })

  describe('getting pxRadialScentWidgetObjectPrepared', function () {
    it('the pxRadialScentWidgetObjectPrepared should be get', function () {
      expect(target.pxRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
    })
    it('the pxRadialScentWidgetObjectPrepared can be set', function () {
      target.pxRadialScentWidgetObjectPrepared.timeStart = {}
      target.pxRadialScentWidgetObjectPrepared.timeEnd = {}
      target.pxRadialScentWidgetObjectPrepared.magnetCustom = 'custom'
      target.pxRadialScentWidgetObjectPrepared.fullDateLabel = ''
      target.pxRadialScentWidgetObjectPrepared.servicesSelected = []
      expect(target.pxRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
    })
  })
})
