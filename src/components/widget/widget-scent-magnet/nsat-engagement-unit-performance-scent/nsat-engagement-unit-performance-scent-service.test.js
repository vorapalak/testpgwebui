describe('NSAT Engagement Unit Performance Scent Service', function() {

    beforeEach(module('nsatEngagementUnitPerfScentModule', 'magnetFieldsModule', 'fieldUnitSearchModule'));

    it('has nsatEngagementUnitPerfScentService defined', inject(function(nsatEngagementUnitPerfScentService) {
        expect(nsatEngagementUnitPerfScentService).toBeDefined();
    }));

    it('has resetSelection function defined', inject(function(nsatEngagementUnitPerfScentService) {
        expect(nsatEngagementUnitPerfScentService.resetSelection).toBeDefined();
    }));

    it('resets scent unit performance params on call to resetSelection', inject(function(nsatEngagementUnitPerfScentService) {
        expect(nsatEngagementUnitPerfScentService.resetSelection).toBeDefined();

        var emptyObject = {
            "widgetTypeId": 0,
            "benchmark": {},
            "units": [],
            "categories": [],
            "nurseRole": {},
            "hierarchyTypeKey": 0
        };
        var nullBenchmark = null;
        var nullPrevUnit = null;
        var nullPrevAnccCat = null;

        nsatEngagementUnitPerfScentService.resetSelection();

        expect(emptyObject).toEqual(nsatEngagementUnitPerfScentService.nsatEngagementUnitPerfScentWidgetObjectPrepared);
        expect(nullBenchmark).toEqual(nsatEngagementUnitPerfScentService.prevBenchmarkSelected);
        expect(nullPrevUnit).toEqual(nsatEngagementUnitPerfScentService.prevUnitSelected);
        expect(nullPrevAnccCat).toEqual(nsatEngagementUnitPerfScentService.prevAnccCategorySelected);

    }));


});
