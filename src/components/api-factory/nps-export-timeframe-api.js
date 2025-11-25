angular.module('npsExportTimeframeApi', [
  'ngResource',
  'utilityModule'
])
.factory('npsExportTimeframeApi', [
  '$resource',
  'ENV',
  '_',
  function ($resource, ENV, _) {
    var url = ENV.URL + '/api/nps/export/timeframe';
    var nsciUrl = ENV.URL + '/api/nps/export/nscitimeframe';
    var nscicustomTimeframeUrl = ENV.URL + '/api/nps/export/nsciexportcustomtimeframe';
    var pxcustomTimeframeUrl = ENV.URL + '/api/nps/export/pxexportcustomtimeframe';

    return $resource(url, {}, {
      query: {
        method: 'GET',
        url: url,
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.map(function (timeframe) {
              return angular.extend({}, timeframe, {
                quarters: _.sortBy(timeframe.quarters, 'id')
              })
            })
          }
        ]
      },

      nsciquery: {
        method: 'GET',
        url: nsciUrl,
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.map(function (timeframe) {
              return angular.extend({}, timeframe, {
                quarters: _.sortBy(timeframe.quarters, 'id')
              })
            })
          }
        ]
      },

      nscicustomtimeframequery: {
        method: 'GET',
        url: nscicustomTimeframeUrl,
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.map(function (timeframe) {
              return angular.extend({}, timeframe, {
                quarters: _.sortBy(timeframe.quarters, 'id')
              })
            })
          }
        ]
      },

      pxcustomtimeframequery: {
        method: 'GET',
        url: pxcustomTimeframeUrl,
        isArray: true,
        transformResponse: [
          angular.fromJson,
          function (data) {
            return data.response.map(function (timeframe) {
              return angular.extend({}, timeframe, {
                quarters: _.sortBy(timeframe.quarters, 'id')
              })
            })
          }
        ]
      }      
    })
  }
])
