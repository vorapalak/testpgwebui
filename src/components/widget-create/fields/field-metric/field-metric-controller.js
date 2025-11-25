angular.module('fieldMetricModule.controller', [
  'metricApiModule',
  'fieldSurveyItemModule'
]).controller('FieldMetricController', ['metricProperty', 'metricApi', 'surveyItemProperty',
  function (metricProperty, metricApi, surveyItemProperty) {
    var self = this

    self.saveMetric = saveMetric

    metricApi.get({
      'surveyItemTypeIds': surveyItemProperty.getSurveyItemTypeIds()
    }).$promise.then(function (data) {
      metricProperty.metrics = self.metrics = data.response

      if (metricProperty.metric === null) {
        selectDefaultMetric()
      } else {
        self.metric = metricProperty.getMetric()
        if (!self.metric) {
          selectDefaultMetric()
        }
      }

      self.saveMetric()
    })

    function selectDefaultMetric () {
      self.metric = metricProperty.getDefault()
    }

    function saveMetric () {
      metricProperty.metric = self.metric
    }
  }
])
