angular.module('radialUnitsApi', [
    'ngResource',
    'utilityModule'
  ])
  .factory('radialUnitsApi', [
    '$resource',
    'ENV',
    '_',
    function ($resource, ENV, _) {
      var url = ENV.URL
      var px = '/api/nps/widgetdata/pxradialdetails'
      var nsci = '/api/Nps/WidgetData/NsciRadialDetails'
      var ndnqi = '/api/Nps/WidgetData/NsatRadialDetails'
      var NsatEng = '/api/Nps/WidgetData/NsatEngagementRadialDetails'
      console.log(ENV.URL)
      return $resource(url, {}, {
        pxquery: {
          method: 'POST',
          url: url + px,
          isArray: true,
          transformResponse: [
            angular.fromJson,
            convert
          ]
        },
        nsciquery: {
          method: 'POST',
          url: url + nsci,
          transformResponse: function (data, header) {
            data = JSON.parse(data)
            return data
          }
        },
        nsatQuery: {
          method: 'POST',
          url: url + ndnqi,
          transformResponse: function (data, header) {
            data = JSON.parse(data)
            return data
          }
        },
        nsatEngQuery: {
          method: 'POST',
          url: url + NsatEng,
          transformResponse: function (data, header) {
            data = JSON.parse(data)
            return data
          }
        }
      })

      function convert (data) {
        return data.response.map(function (radialUnit) {
          return {
            siteName: radialUnit.siteName,
            unitName: radialUnit.unitName,
            displayName: radialUnit.displayName,
            serviceAbbreviation: radialUnit.serviceAbbreviation,
            outperformance: radialUnit.outperformance,
            isOutperforming: radialUnit.isOutperforming
          }
        })
      }
    }
  ])
