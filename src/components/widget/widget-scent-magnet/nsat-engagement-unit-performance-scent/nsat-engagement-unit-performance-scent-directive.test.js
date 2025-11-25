describe('NSAT Engagemenet Unit Performance Directive', function() {
    var $compile, $rootScope, element;


    beforeEach(
        module('nsatEngagementUnitPerfScentModule', function($provide) {

            $provide.value('$sessionStorage', { accountSelected: {}, userProfile: {} });


            $provide.service('nsatEngagementUnitPerfScentService', function() {
                this.resetSelection = jasmine.createSpy();
            });

            $provide.service('benchmarkPeergroupService', function() {
                this.resetSelection = jasmine.createSpy();
            });

            $provide.service('anccCategoryService', function() {
                this.resetSelection = jasmine.createSpy();
            });

            $provide.service('unitSearchService', function() {
                this.resetSelection = jasmine.createSpy();
                this.sortByNaturally = jasmine.createSpy();
            });

            $provide.service('magnetSoiFooterService', function() {
                this.resetSelection = jasmine.createSpy();
            });

            $provide.service('benchmarkPeergroupService', function() {
                this.resetSelection = jasmine.createSpy();
            });

            $provide.service('nurserolesservice', function() {
            });

        })
    );


    beforeEach(module('templatesModule'));

    beforeEach(inject(function(_$compile_, _$rootScope_, _$controller_) {

        $compile = _$compile_;
        $rootScope = _$rootScope_;

        var isolateScopeMock = {
            'property': {},
            'npsWidgetId': 1,
            'npsWidgetTypeId': 12,
            'widgetDetail': {}
        };


        controller =
            _$controller_('NsatEngagementUnitPerfScentController', {
                '$scope': $rootScope
            }, isolateScopeMock);

        element = angular.element("<div nsat-engagement-unit-perf-scent></div>");
        $compile(element)($rootScope);

    }));


    it('shows the footer when benchmark list, ancc cat list, and unit list are selected', inject(function(benchmarkPeergroupService, unitSearchService, anccCategoryService, magnetSoiFooterService) {
        var showFooter = true;
        benchmarkPeergroupService.benchmarkList = [1];
        unitSearchService.unitList = [1];
        anccCategoryService.anccCategoryList = [1];

        controller.showHideMagnetFooter();
     
        expect(showFooter).toEqual(controller.showNsatEngagementUnitPerfMagnetFooter);

    }));

    it('hides footer if any of benchmark/ancc/units are not selected', inject(function(benchmarkPeergroupService, unitSearchService, anccCategoryService, magnetSoiFooterService) {
        var showFooter = false;
        benchmarkPeergroupService.benchmarkList = null;
        unitSearchService.unitList = [1];
        anccCategoryService.anccCategoryList = [1];

        controller.showHideMagnetFooter();
     
        expect(showFooter).toEqual(controller.showNsatEngagementUnitPerfMagnetFooter);
    }));

    it('enables the confirm button if units, ancc, and benchmarks have valid values', inject(function(benchmarkPeergroupService, unitSearchService, anccCategoryService, magnetSoiFooterService, nurserolesservice) {
        var submitBtn = true;
        var cancelBtn = true;

        nurserolesservice.nurseRoleSelected = [1];
        benchmarkPeergroupService.benchmarkSelected = [1];
        unitSearchService.unitSelected = [1];
        anccCategoryService.anccCategorySelected = [1];

        controller.enableDisableConfirmButton(12);

        expect(submitBtn).toEqual(magnetSoiFooterService.submit);
        expect(cancelBtn).toEqual(magnetSoiFooterService.cancel);
    }));

    it('disables the confirm button if units, ancc, and benchmarks do NOT have valid values', inject(function(benchmarkPeergroupService, unitSearchService, anccCategoryService, magnetSoiFooterService) {
        var submitBtn = false;
        var cancelBtn = true;

        benchmarkPeergroupService.benchmarkSelected = [1];
        unitSearchService.unitSelected = [];
        anccCategoryService.anccCategorySelected = [1];

        controller.enableDisableConfirmButton(12);

        expect(submitBtn).toEqual(magnetSoiFooterService.submit);
        expect(cancelBtn).toEqual(magnetSoiFooterService.cancel);
    }));
});
