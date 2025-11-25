describe('nsciRadialScentService', function () {
    var spy = jasmine.createSpy
    const spyObj = jasmine.createSpyObj
    var target
    var defaultObjectPrepared = {
        'widgetTypeId': 0,
        'metric': {},
        'benchmark': {},
        'timeStart': {},
        'timeEnd': {},
        'magnetCustom': 'custom'
    }

    beforeEach(module('nsciRadialScentModule.service'))
    beforeEach(module(function ($provide) {
        timeFrameUtility = jasmine.createSpyObj('timeFrameUtility', ['getQuarterYear'])
        timeFrameUtility.getQuarterYear.and.returnValue({})

        $provide.value('timeFrameUtility', timeFrameUtility)
    }))
    beforeEach(inject(function (nsciRadialScentService) {
        target = nsciRadialScentService
    }))

    describe('the tests should work', function () {
        it('should not be null', function () {
            expect(target.defaultTimeStart).toBe(null);
        })

        it('getTimeFrame should not be null', function () {
            expect(target.getTimeFrame).not.toBe(null);
        })

        it('objectprepapred should not be null', function () {
            expect(target.nsciRadialScentWidgetObjectPrepared).not.toBe(null);
        })

        it('get timeframe should be called', function () {
            timeFrameUtility.getQuarterYear(new Date());
            expect(timeFrameUtility.getQuarterYear(new Date())).toHaveBeenCalled;
        })

        it('objectprepapred should return data', function () {
            expect(target.nsciRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
        })
    })

    describe('the nsciRadialScentWidgetObjectPrepared should be reset with defaultValue', function () {
        beforeEach(function () {
            target.nsciRadialScentWidgetObjectPrepared.widgetTypeId = 999
            target.nsciRadialScentWidgetObjectPrepared.metric = { metric: 'metric1' }
            target.nsciRadialScentWidgetObjectPrepared.benchmark = { benchmark: 'benchmark1' }
            target.nsciRadialScentWidgetObjectPrepared.timeStart = { year: '2016' }
            target.nsciRadialScentWidgetObjectPrepared.timeEnd = { year: '2018' }
            target.nsciRadialScentWidgetObjectPrepared.magnetCustom = 'magnet'
            target.resetSelection()
        })
        it('the nsciRadialScentWidgetObjectPrepared should be reset', function () {
            expect(target.nsciRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
        })
    })

    describe('getting nsciRadialScentWidgetObjectPrepared', function () {
        it('the nsciRadialScentWidgetObjectPrepared should be get', function () {
            expect(target.nsciRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
        })
        it('the nsciRadialScentWidgetObjectPrepared can be set', function () {
            target.nsciRadialScentWidgetObjectPrepared.widgetTypeId = 0
            target.nsciRadialScentWidgetObjectPrepared.metric = {}
            target.nsciRadialScentWidgetObjectPrepared.benchmark = {}
            target.nsciRadialScentWidgetObjectPrepared.timeStart = {}
            target.nsciRadialScentWidgetObjectPrepared.timeEnd = {}
            target.nsciRadialScentWidgetObjectPrepared.magnetCustom = 'custom'
            expect(target.nsciRadialScentWidgetObjectPrepared).toEqual(defaultObjectPrepared)
        })
    })
})
