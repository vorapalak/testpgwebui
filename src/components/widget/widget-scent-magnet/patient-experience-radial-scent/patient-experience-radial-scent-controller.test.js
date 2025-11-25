describe('PxRadialScentController', function () {
  const pxWidgetRadial = 7

  var spy = jasmine.createSpy
  var spyObj = jasmine.createSpyObj

  var vm,
      scope,
    controller,
    pxRadialScentService,
    magnetSoiFooterService,
    fieldRadioService,
    multiservicewindowservice,
    dateTypeRadioApi,
    dateTypeSelected

    var widgetDetail = {}

  beforeEach(module('pxRadialScentModule.controller'))
  beforeEach(inject(function ($controller) {
    controller = $controller

    scope = spyObj('scope', ['$on', '$broadcast'])
    magnetSoiFooterService = {}
    fieldRadioService = {}
    multiservicewindowservice = {}
    dateTypeRadioApi = {
      applyLabels: spy()
      }
      dateTypeSelected = "recDate"

    pxRadialScentService = {
      resetSelection: spy(),
      pxRadialScentWidgetObjectPrepared: {},
      getTimeframe: spy(),
      prevTimeframeStart: {},
      prevTimeframeEnd: {}
    }
  }))

  describe('Controller Setup', function () {
    beforeEach(function () {
      setController()
    })
    it('pxRadialScentService.resetSelection should be call', function () {
      expect(pxRadialScentService.resetSelection).toHaveBeenCalled()
    })
    it('loadComponent() => updateAndSetDisableFields => setFields', function () {
      expect(pxRadialScentService.pxRadialScentWidgetObjectPrepared.widgetTypeId).toBe(vm.npsWidgetTypeId)
    })
    it('loadComponent() => updateAndSetDisableFields => setEnableButton(false)', function () {
      expect(magnetSoiFooterService.submit).toBe(false)
      expect(magnetSoiFooterService.cancel).toBe(false)
      expect(scope.$broadcast).toHaveBeenCalledWith('magnet-footer-service-changed', pxRadialScentService.pxRadialScentWidgetObjectPrepared.widgetTypeId)
    })
    it('px-radial-scent-reset should be registered', function () {
      expect(scope.$on).toHaveBeenCalledWith('px-radial-scent-reset', jasmine.any(Function))
    })
  })

  function setController () {
    var bindings = {
      widgetDetail: widgetDetail,
      npsWidgetTypeId: pxWidgetRadial,
      dateTypeRadioApi: dateTypeRadioApi,
      dateTypeSelected: dateTypeSelected
    }
    vm = controller('PxRadialScentController', {
      '$scope': scope,
      'pxRadialScentService': pxRadialScentService,
      'magnetSoiFooterService': magnetSoiFooterService,
      'fieldRadioService': fieldRadioService,
      'multiservicewindowservice': multiservicewindowservice
    }, bindings)
  }
})
