describe('chartUnitPerformancePx', function () {
  var scope, compile, template, element;
  var pxUnitPerfScentService = { pxUnitPerfScentWidgetObjectPrepared: { dateTypeLabel: 'Received Date' } }
  beforeEach(module('templatesModule'))
  beforeEach(module('chartUnitPerformancePxModule.directive'))
  beforeEach(module(function ($provide) {
    $provide.value('chartNpsDataApi', {})
    $provide.value('$state', {})
    $provide.value('$sessionStorage', {userProfile: {}})
    $provide.value('pxUnitPerfScentService', pxUnitPerfScentService)
  }))
  beforeEach(inject(function ($rootScope, $compile) {
    scope = $rootScope
    compile = $compile
  }))

  describe('link(..)', function () {
    beforeEach(function () {
      template = "<div chart-unit-performance-px widget-id='8'></div>"
      element = compile(template)(scope)
      scope.$digest()
      pxUnitPerfScentService.pxUnitPerfScentWidgetObjectPrepared.dateTypeLabel
    })

    it('the directive chartId should be chart', function () {
      expect(element.find('#chart').attr('id')).toBe('chart')
    })
  })
})
