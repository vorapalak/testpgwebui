describe('chart-unit-performance-nsci-directive', function(){
  var $compile, $rootScope;
  
  beforeEach(
    module('chartUnitPerformanceNsciModule', function($provide){
      $provide.service('chartNpsDataApi', function($q){
        this.getUnitPerformanceWidgetDataMock = function (callback){
          queryDeferred = $q.defer();
          queryDeferred.promise.then(callback);
          return { $promise: queryDeferred.promise };
        };
      });
      $provide.value('$sessionStorage', { accountSelected: {}});
      
      $provide.service('unitPerformanceNsciService', function(){
        this.getUnitPerformanceChartConfiguration = jasmine.createSpy();
        this.getUnitIdArray = jasmine.createSpy();
      }); 
    })
  );


  beforeEach(module('templatesModule'));


  beforeEach(inject(function(_$compile_, _$rootScope_, _$controller_){
    $compile    = _$compile_;
    $rootScope  = _$rootScope_;

    var isolateScopeMock = {
      'widgetId': 8
    };


    controller = 
      _$controller_('UnitPerformanceNsciController', {
        '$scope': $rootScope
      }, isolateScopeMock);
  }));


  it('should show error message when chart not displayed', function() {

    // Compile a piece of HTML containing the directive
    var element = $compile("<div chart-unit-performance-nsci></div>")($rootScope);
    
    // fire all the watches, so the scope expression {{1 + 1}} will be evaluated
    $rootScope.$digest();
  
    // Check that the compiled element contains the templated content
    expect(element.html()).toContain("No data has been returned. Please review your widget settings.");
  });


  // it('should show highchart', function() {
  //   console.log(controller.unitPerformanceResultAvailable);
  //   controller.unitPerformanceResultAvailable = true;
  //   console.log(controller.unitPerformanceResultAvailable);

  //   // Compile a piece of HTML containing the directive
  //   var element = $compile("<div chart-unit-performance-nsci></div>")($rootScope);
    
  //   // fire all the watches, so the scope expression {{1 + 1}} will be evaluated
  //   $rootScope.$digest();
  //   // console.log(element.html());

  //   // Check that the compiled element contains the templated content
  //   expect(element.html()).toContain("<div data-highcharts-chart");
  // });

});

