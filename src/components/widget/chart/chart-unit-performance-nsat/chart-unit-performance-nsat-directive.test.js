describe('chart-unit-performance-nsat-directive', function() {
  var $compile, $rootScope, element;

  beforeEach(
    module('chartUnitPerformanceNsatModule', function($provide) {
      $provide.service('chartNpsDataApi', function($q) {
        this.getUnitPerformanceWidgetData = function(callback, requestBody) {
          console.log(requestBody);
          queryDeferred = $q.defer();
          queryDeferred.promise.then = function(call) {
              return call({ response: 'categories' });
            }
            // then(function(call){

          // return call({response: 'categories'})});
          // // queryDeferred.promise.then(function({data : {response: 'categories'}}));
          return { $promise: queryDeferred.promise };
        };
        // this.getUnitPerformanceWidgetDataMock = jasmine.createSpy();
      });
      $provide.value('$sessionStorage', { userProfile: {} });

      $provide.service('chartUnitPerformanceNsatService', function() {
        this.getUnitPerformanceChartConfiguration = jasmine.createSpy();
      });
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
      'chartHideScent': true,
      'widgetPeergroup': 'All U.S. Facilites'
    };


    controller =
      _$controller_('UnitPerformanceNsatController', {
        '$scope': $rootScope
      }, isolateScopeMock);

    element = angular.element("<div chart-unit-performance-nsat></div>");
    $compile(element)($rootScope);

  }));


  it('should show error message when nsat chart not displayed', function() {

    // Compile a piece of HTML containing the directive
    // var element = $compile("<div chart-unit-performance-nsat></div>")($rootScope);

    // fire all the watches, so the scope expression {{1 + 1}} will be evaluated
    $rootScope.$digest();

    // Check that the compiled element contains the templated content
    expect(element.html()).toContain("No data has been returned. Please review your widget settings.");
  });

  // it('should listen and recieve object from SOI panel',function(){
  //  // spyOn('chartNpsDataApi','getUnitPerformanceWidgetDataMock).and.callThrough();
  //  $rootScope.$broadcast('nsat-unit-perf-scent-widget-object-changed');
  //  expect(controller.unitPerformanceNsatResultAvailable).toEqual(true);
  // });

});


