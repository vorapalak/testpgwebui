describe('NSAT Engagement Unit Performance Chart Directive', function() {
  var $compile, $rootScope, element, stateSpy

  beforeEach(
    module('chartUnitPerformanceNsatEngagementModule', function($provide) {
      $provide.service('chartNpsDataApi', function($q) {
        this.getUnitPerformanceWidgetData = function(callback, requestBody) {
          queryDeferred = $q.defer();
          queryDeferred.promise.then = function(call) {
              return call({ response: 'categories' });
            }
          return { $promise: queryDeferred.promise };
        };
      });
      $provide.value('$sessionStorage', { userProfile: {} });
      stateSpy = jasmine.createSpyObj('$state', ['go'])
      $provide.value('$state', stateSpy)
    })
  );

  beforeEach(module('templatesModule'));

  beforeEach(inject(function(_$compile_, _$rootScope_, _$controller_) {
    $compile = _$compile_;
    $rootScope = _$rootScope_;

    var isolateScopeMock = {
      'widgetId': 8,
      'chartNsatSoiPanel': true
    };

    controller =
      _$controller_('UnitPerformanceNsatEngagementController', {
        '$scope': $rootScope
      }, isolateScopeMock);

    element = angular.element("<div chart-unit-performance-nsat-engagement></div>");
    $compile(element)($rootScope);

  }));

  it('show error message when nsat engagement chart not displayed', function() {
    $rootScope.$digest();

    // Check that the compiled element contains the templated content
    expect(element.html()).toContain("No data has been returned. Please review your widget settings.");
  });

});
