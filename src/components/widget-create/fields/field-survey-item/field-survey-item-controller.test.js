describe('FieldSurveyItemController', function () {
  var $controller, scope, target, finallyCallback,
    surveyItemProperty, serviceApi, serviceSiteProperty,
    gmService, widgetSaveService, wizardContainerService,
    ivhTreeviewMgr, _, $q, then

  beforeEach(module('fieldSurveyItemModule.controller'))

  beforeEach(inject(function (_$controller_, $rootScope) {
    $controller = _$controller_
    scope = $rootScope.$new()
  }))

  beforeEach(function () {
    surveyItemProperty = {}
    serviceSiteProperty = {}
    serviceApi = jasmine.createSpyObj('serviceApi', ['getSurveyItems'])
    gmService = jasmine.createSpyObj('gmService', [''])
    widgetSaveService = jasmine.createSpyObj('widgetSaveService', [''])
    wizardContainerService = jasmine.createSpyObj('wizardContainerService', [''])
    _ = jasmine.createSpyObj('_', [''])
    $q = jasmine.createSpyObj('$q', ['when'])
    then = jasmine.createSpy('then')
    ivhTreeviewMgr = jasmine.createSpyObj('ivhTreeviewMgr', ['deselectAll'])

    scope.singleSelect = 'false'

    serviceSiteProperty.serviceSelected = {
      serviceId: 1
    }

    surveyItemProperty.surveyItemList = {
      serviceId: 1
    }

    then.and.returnValue({finally: function (callback) {
      finallyCallback = callback
    }})

    $q.when.and.returnValue({finally: jasmine.createSpy('when.finally')})

    serviceApi.getSurveyItems.and.returnValue({
      $promise: {
        then: then
      }
    })
  })

  describe('deSelectAllCta(..)', function () {
    describe('Not single select', function () {
      beforeEach(function () {
        target = constructor()
        target.singleSelect = 'false'
        target.surveyItemListCahps = []
        target.surveyItemListPg = []
        finallyCallback()
      })
      it('deselectAll needs to be called', function () {
        target.deSelectAllCta(target.surveyItemListCahps, 'cahps')
        expect(ivhTreeviewMgr.deselectAll).toHaveBeenCalled()
      })
    })
    describe('Single select', function () {
      describe('PG Questions and PG Action is enabled', function () {
        beforeEach(function () {
          target = constructor()
          target.singleSelect = 'true'
          target.surveyItemListCahps = [{selected: false, surveyItems: []}]
          target.surveyItemListPg = []
          finallyCallback()
        })
        it('deselectAll needs to be called', function () {
          target.deSelectAllCta(target.surveyItemListPg, 'pg')
          expect(ivhTreeviewMgr.deselectAll).toHaveBeenCalled()
        })
      })
      describe('PG Questions and PG Action is disabled', function () {
        beforeEach(function () {
          target = constructor()
          target.singleSelect = 'true'
          target.surveyItemListCahps = [{selected: true, surveyItems: []}]
          target.surveyItemListPg = []
          finallyCallback()
        })
        it('deselectAll needs to be called', function () {
          target.deSelectAllCta(target.surveyItemListPg, 'pg')
          expect(ivhTreeviewMgr.deselectAll).not.toHaveBeenCalledWith(target.surveyItemListPg)
        })
      })
      describe('CAHPS Questions and CAHPS Action is enabled', function () {
        beforeEach(function () {
          target = constructor()
          target.singleSelect = 'true'
          target.surveyItemListPg = [{selected: false, surveyItems: []}]
          target.surveyItemListCahps = []
          finallyCallback()
        })
        it('deselectAll needs to be called', function () {
          target.deSelectAllCta(target.surveyItemListCahps, 'cahps')
          expect(ivhTreeviewMgr.deselectAll).toHaveBeenCalled()
        })
      })
      describe('CAHPS Questions and CAHPS Action is disabled', function () {
        beforeEach(function () {
          target = constructor()
          target.singleSelect = 'true'
          target.surveyItemListPg = [{selected: true, surveyItems: []}]
          target.surveyItemListCahps = []
          finallyCallback()
        })
        it('deselectAll needs to be called', function () {
          target.deSelectAllCta(target.surveyItemListCahps, 'cahps')
          expect(ivhTreeviewMgr.deselectAll).not.toHaveBeenCalledWith(target.surveyItemListPg)
        })
      })
    })
  })

  function constructor () {
    return $controller('FieldSurveyItemController', {
      surveyItemProperty: surveyItemProperty,
      $scope: scope,
      serviceApi: serviceApi,
      serviceSiteProperty: serviceSiteProperty,
      globalMessagesService: gmService,
      widgetSaveService: widgetSaveService,
      wizardContainerService: wizardContainerService,
      ivhTreeviewMgr: ivhTreeviewMgr,
      _: _,
      $q: $q
    })
  }
})
