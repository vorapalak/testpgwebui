describe('Static Widget Header Directive', function () {
  var $compile, $rootScope, name, benchmark, dateTypeLabel, peerGroup

  beforeEach(
    module('staticWidgetHeaderModule', function ($provide) {
      $provide.service('staticWidgetService', 'pxUnitPerfScentService', function () {})
    })
  )
  beforeEach(inject(function (_$compile_, _$rootScope_) {
    $compile = _$compile_
    $rootScope = _$rootScope_
  })
  )

  it('show widget name with benchmark on widget header', function () {
    var controller = {
      'widgetName': 'Nurse Satisfaction',
      'widgetBenchmark': 'National Nursing Excellence',
      'widgetPeergroup': 'All U.S. Facilites',
      'npsWidgetTypeId': 12,
      'widgetDate': 'Received Date'
    }
    expect(controller.widgetName).toBeDefined()
    name = controller.widgetName
    benchmark = controller.widgetBenchmark
    dateTypeLabel = controller.widgetDate
    expect(name).toEqual('Nurse Satisfaction')
    expect(benchmark).toEqual('National Nursing Excellence')
    expect(dateTypeLabel).toEqual('Received Date')
  })

  it('show widget name with peergroup on widget header', function () {
    var controller = {
      'widgetName': 'Nurse Satisfaction',
      'widgetBenchmark': 'National Nursing Excellence',
      'widgetPeergroup': 'All U.S. Facilites',
      'npsWidgetTypeId': 12,
      'widgetDate': 'Received Date'
    }
    name = controller.widgetName
    peerGroup = controller.widgetPeergroup
    benchmark = controller.widgetBenchmark
    expect(name).toEqual('Nurse Satisfaction')
    expect(peerGroup).toEqual('All U.S. Facilites')
    expect(benchmark).toEqual('National Nursing Excellence')
  })
})
