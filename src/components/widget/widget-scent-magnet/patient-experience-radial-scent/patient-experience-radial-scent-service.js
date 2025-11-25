'use strict'

angular.module('pxRadialScentModule.service', [
  'utilityModule.site',
  'peergroupApi',
  'npsExportTimeframeApi',
  'utilityModule.naturalSort',
  'userProfileModule'
]).factory('pxRadialScentService', [
  'npsExportTimeframeApi',
  'pxExportFormHelper',
  function (npsExportTimeframeApi, pxExportFormHelper) {
    var pxRadialScentWidgetObjectPrepared = InitPxRadialScentWidgetObjectPrepared();

    return {
      resetSelection: resetSelection,
      pxRadialScentWidgetObjectPrepared: pxRadialScentWidgetObjectPrepared,
      prevTimeframeSelected: {},
      getTimeframe: getTimeframe,
      getDateTypes: getDateTypes,
      getDefaultDateType: getDefaultDateType,
      prevTimeframeStart: {},
      prevTimeframeEnd: {},
      defaultTimeStart: null,
      defaultTimeEnd: null,
      prevMagnetCustom: 'custom',
      prevDateType: 'recDate',
      getFullDateLabel: getFullDateLabel
    }

    function resetSelection() {
      this.pxRadialScentWidgetObjectPrepared = InitPxRadialScentWidgetObjectPrepared();
    }

    function InitPxRadialScentWidgetObjectPrepared() {
      var exportTimeFrame = pxExportFormHelper.getQuarterYear();

      return {
        'widgetTypeId': 0,
        'timeStart': exportTimeFrame,
        'timeEnd': exportTimeFrame,
        'magnetCustom': 'custom',
        'dateTypeSelected': 'recDate',
        'fullDateLabel': '',
        'servicesSelected': []
      }
    }

    function timeframeComparer(a, b) {
      return b.year - a.year
    }

    function quarterComparer(a, b) {
      return a.id - b.id
    }

    function getTimeframe() {
      return npsExportTimeframeApi.query(function (timeframe) {
        timeframe.sort(timeframeComparer)
        timeframe.forEach(function (tf) {
          tf.quarters.sort(quarterComparer)
        })
      })
    }

    function getDefaultDateType() {
      return "recDate"
    }

    function getDateTypes() {
      var updatedLabels = [
        { id: 0, label: "Received Date" },
        { id: 1, label: "Discharge/Visit Date" }
      ]
      return updatedLabels;
    }

    function getFullDateLabel() {
      if (getDateTypes.updatedLabels.id === 0) { }
    }

  }])

