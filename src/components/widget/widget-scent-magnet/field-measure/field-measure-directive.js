'use strict'

angular.module('fieldMeasureModule').directive('fieldMeasure', [function () {
  return {
    restrict: 'A',
    templateUrl: './components/widget/widget-scent-magnet/field-measure/field-measure.html',
    scope: {
      'widgetDetail': '='
    },
    controller: 'fieldMeasureController',
    controllerAs: 'fieldVm',
    bindToController: true // this will enable controllerAs syntax for IsolateScope
  }
}])

angular.module('fieldMeasureModule').controller('fieldMeasureController', [
  '$rootScope',
  '$scope',
  '$sessionStorage',
  'measureService',
  'nsciUnitPerfScentService',
  function (
     $rootScope,
     $scope,
     $sessionStorage,
     measureService,
     nsciUnitPerfScentService
  ) {
    var fieldVm = this
    var fieldMeasureDefaultValue ='Injury Falls Per 1,000 Patient Days'
    var isMeasureDefault = true;
    fieldVm.measureService = measureService
    fieldVm.measureService.resetSelection()

    initMeasure()

    function initMeasure () {
      setDefaultMeasure()
    }

    function setDefaultMeasure () {
    
      if (typeof fieldVm.widgetDetail.nsciMeasures !== 'undefined' && fieldVm.widgetDetail.nsciMeasures !== null) {
        fieldVm.measureList = _.sortBy(fieldVm.widgetDetail.nsciMeasures, function (measure) { return measure.name.toLowerCase() }) // sorted alphabatically
        fieldVm.measureList.forEach(function (measurename) {
          if (measurename.name === fieldMeasureDefaultValue) {
            fieldVm.measureSelected = measurename
            isMeasureDefault = false
          }
        })
        if (isMeasureDefault) fieldVm.measureSelected = fieldVm.measureList[0];
      saveMeasure()
      }
    }

    fieldVm.setMeasure = function () {
      saveMeasure()
    }

    function saveMeasure () {
      measureService.measureList = fieldVm.measureList
      measureService.measureSelected = fieldVm.measureSelected
      $rootScope.$broadcast('magnet-measure-selection-changed', measureService)
    }

    $scope.$on('nsci-unit-perf-scent-reset', function (event, args) {
      if (typeof nsciUnitPerfScentService.prevMeasureSelected !== 'undefined' && nsciUnitPerfScentService.prevMeasureSelected !== null)
        resetFieldMeasure()
    }, true)

    function resetFieldMeasure () {
      fieldVm.measureSelected = _.findWhere(fieldVm.measureList, {id: nsciUnitPerfScentService.prevMeasureSelected.id})
      measureService.measureList = fieldVm.measureList
      measureService.measureSelected = fieldVm.measureSelected
    }
  }])
