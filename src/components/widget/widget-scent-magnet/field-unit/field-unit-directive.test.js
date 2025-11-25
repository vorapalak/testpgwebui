describe('Directive: field-unit', function() {
	var $compile, $rootScope;

	beforeEach(module('fieldUnitModule', function($provide) {
     
      $provide.service('magnetServiceApi', function($q) {
        this.getPxDashboardWidgetUnits = function(callback, requestBody) {
          console.log(requestBody);
          queryDeferred = $q.defer();
          queryDeferred.promise.then = function(call) {
              return call({ response: 'units' });
            }
          return { $promise: queryDeferred.promise };
        };
      });

      $provide.value('$sessionStorage', { accountSelected: {} });

      $provide.service('pxUnitPerfScentService', function() {
        this.prevUnitList = jasmine.createSpy();
        this.prevUnitSelected = jasmine.createSpy();
      });

      $provide.service('unitService', function() {
        this.prevUnitList = jasmine.createSpy();
      });

      $provide.service('ivhTreeviewMgr', function() {
        this.deselectAll = jasmine.createSpy();
      });

    })
  );

});