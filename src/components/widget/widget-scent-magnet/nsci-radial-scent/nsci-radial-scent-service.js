'use strict'

angular.module('nsciRadialScentModule.service', []).factory('nsciRadialScentService', [
  'timeFrameUtility',
  function (timeFrameUtility) {
    var nsciRadialScentWidgetObjectPrepared = {
      'widgetTypeId': 0,
      'metric': {},
      'benchmark': {},
      'timeStart': {},
      'timeEnd': {}
    }

    var nsciRadialScentWidgetObjectPrepared = InitNsciRadialScentWidgetObjectPrepared()

    return {
      resetSelection: resetSelection,
      nsciRadialScentWidgetObjectPrepared: nsciRadialScentWidgetObjectPrepared,
      timeframeSelected: {},
      prevTimeframeSelected: {},
      prevTimeframeStart: {},
      prevTimeframeEnd: {},
      defaultTimeStart: null,
      defaultTimeEnd: null,
      prevMagnetCustom: 'custom'
    }

    function resetSelection() {
      this.nsciRadialScentWidgetObjectPrepared = InitNsciRadialScentWidgetObjectPrepared()
    }

    function InitNsciRadialScentWidgetObjectPrepared() {
      var today = new Date();
      var nsciQY = timeFrameUtility.getQuarterYear(today);

      return {
        'widgetTypeId': 0,
        'benchmark': {},
        'metric': {},
        'timeStart': nsciQY,
        'timeEnd': nsciQY,
        'magnetCustom': 'custom'
      }
    }
  }])
