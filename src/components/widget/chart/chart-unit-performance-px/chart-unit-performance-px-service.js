'use strict'

angular.module('chartUnitPerformancePxModule.service', [
  'utilityModule',
  'utilityModule.arrays',
  'utilityModule.peergroup',
  'chartsModule.common.states',
  'chartsModule.common.messages'
])
.factory('unitPerformancePxService', [
  '$filter',
  '$state',
  '_',
  'peergroup',
  'widgetState',
  'widgetMessage',
  function ($filter, $state, _, peergroup, widgetState, widgetMessage) {
    return {
      getUnitPerformanceChartConfiguration: getDefaultConfiguration,
      getUnitCssPairs: getUnitCssPairs,
      getUnitSeriesData: getUnitSeriesData,
      getPeerGroupSeriesData: getPeerGroupSeriesData,
      setChartHeading: setChartHeading,
      getUnitNameById: getUnitNameById,
      calculateEndState: calculateEndState,
      widgetStateIsError: widgetStateIsError,
      getWidgetStateError: getWidgetStateError
    }

    function getDefaultConfiguration () {
      var defaultChartConfiguration

      defaultChartConfiguration = {
        options: {
          chart: {
            height: 290,
            loading: true,
            marginTop: 70,
            marginLeft: 225,
            backgroundColor: '#FFFFFF',
            spacingBottom: 10,
            events: {},
            style: {
              fontFamily: 'Roboto'
            },
            plotOptions: {
              series: {
                stacking: ''
              }
            }
          },
          exporting: {
            sourceWidth: 1200,
            sourceHeight: 300,
            scale: 2,
            allowHTML: true,
            buttons: {
              contextButton: {
                menuItems: [{
                  textKey: 'printChart',
                  text: 'Print Current View',
                  onclick: function () {
                    this.print()
                  }
                },
                {
                  text: 'Create PDF Graph',
                  onclick: function () {
                    $state.go('px-export')
                  }
                }]
              }

            },
            chartOptions: {
              title: { text: '' }
            }
          },
          title: {
            text: '',
            style: {
              fontSize: 14,
              marginTop: 50,
              color: '#555555'
            }
          },
          legend: {
            align: 'left',
            verticalAlign: 'bottom',
            layout: 'vertical',
            x: 10,
            y: 0,
            enabled: true,
            symbolHeight: 10,
            symbolWidth: 12,
            itemStyle: {
              fontSize: '12',
              marginLeft: '10px',
              color: '#555555',
              distance: 50
            }
          },
          subtitle: {
            text: '',
            style: {
              fontSize: 14,
              marginTop: 50,
              color: '#555555'
            }
          },
          xAxis: [{
            categories: [],
            labels: {
              align: 'center',
              x: 0,
              y: 15,
              useHTML: true,
              defer: false,
              enabled: true,
              formatter: function () {
                var yValue = ''
                var currentX = this.value
                var xIndex = _.findIndex(this.chart.xAxis[0].categories, function (catItem) {
                  return catItem === currentX
                })
                var getY = function (series) {
                  if (series === undefined || series.length === 0) return ''
                  _.each(series.points, function (point) {
                    if (point.x === xIndex) {
                      yValue = point.name
                    }
                  })
                  return yValue
                }
                var dataTable = '<div class="px-unit-performance-chart-data-table"><div>' + this.value + '</div>'
                for (var i = 0; i < this.chart.series.length; i++) {
                  dataTable += '<div>' + getY(this.chart.series[i]) + '</div>'
                }
                dataTable += '</div>'
                return dataTable
              }
            }
          }],
          yAxis: {
            ceiling: 100,
            floor: 0,
            tickInterval: 50,
            title: {
              x: -20,
              enabled: true,
              text: '',
              style: {
                fontWeight: 'normal'
              }
            },
            labels: {
              align: 'left',
              x: -20,
              y: 8
            }
          },
          lang: {
            noData: ''
          },
          labels: {
            items: [{
              html: '',
              style: {
                left: '0px',
                top: '18px',
                color: 'black',
                fontSize: '8'
              }
            }]
          },
          credits: {
            enabled: false
          },
          loading: false
        },
        size: {},
        series: []
      }

      return defaultChartConfiguration
    }

    function getUnitCssPairs (units) {
      var unitCssPairs = []
      if (typeof units !== 'undefined' && units !== null) {
        unitCssPairs = units.map(function (units) {
          return {
            'CssId': units.cssId,
            'UnitId': units.id
          }
        })
      }
      return unitCssPairs
    }

    function getUnitSeriesData (unitSet, isSites) {
      var unitsSeriesData = new Map()
      _.each(unitSet, function (quarterlyUnitScore) {
        _.each(quarterlyUnitScore.units, function (units) {
          var unitsSeriesDataKey = isSites === true ? units.unit.clientServiceSiteId : units.unit.id + '-' + units.unit.clientServiceSiteId

          if (unitsSeriesData.get(unitsSeriesDataKey) === undefined) {
            var unitQuarterlyData = []
            unitQuarterlyData[0] = {y: units.value, name: $filter('twoDecimalPointNumber')(units.value, 2), surveyCount: units.surveyCount}
            unitsSeriesData.set(unitsSeriesDataKey, unitQuarterlyData)
          } else {
            unitQuarterlyData = unitsSeriesData.get(unitsSeriesDataKey)
            unitQuarterlyData[unitQuarterlyData.length] = {y: units.value, name: $filter('twoDecimalPointNumber')(units.value, 2), surveyCount: units.surveyCount}
            unitsSeriesData.set(unitsSeriesDataKey, unitQuarterlyData)
          }
        })
      })

      return unitsSeriesData
    }

    function getPeerGroupSeriesData (peerGroupSet) {
      return peerGroupSet.map(function (quarterPeerGroupScore) {
        return {
          y: getPeergroupScore(quarterPeerGroupScore.peerGroupScore),
          label: quarterPeerGroupScore.quarter.label,
          name: getPeergroupN(quarterPeerGroupScore.peerGroupScore.peerGroup, quarterPeerGroupScore.peerGroupScore.value),
          peergroupN: peergroup.getPeerGroupNFromData(quarterPeerGroupScore.peerGroupScore.peerGroup)
        }
      })
    }
    function getPeergroupScore (peerGroupScore) {
      if (peerGroupScore.peerGroup && peergroup.hasNLessThanMinimumN(peerGroupScore.peerGroup)) {
        return null
      }
      return peerGroupScore.value
    }
    function getPeergroupN (peergroupData, value) {
      if (peergroupData.peerGroupN && peergroup.hasNLessThanMinimumN(peergroupData)) {
        return peergroup.getPeerGroupNFromData(peergroupData)
      }
      return $filter('twoDecimalPointNumber')(value, 2)
    }

    function setChartHeading (unitPerformancePxConfig) {
      var chartHeading = ''
      if (typeof unitPerformancePxConfig !== 'undefined' && unitPerformancePxConfig !== null &&
        typeof unitPerformancePxConfig.category !== 'undefined' && unitPerformancePxConfig.category !== null && unitPerformancePxConfig.category.name !== 'undefined' &&
        typeof unitPerformancePxConfig.surveyItem !== 'undefined' && unitPerformancePxConfig.surveyItem !== null && unitPerformancePxConfig.surveyItem.name !== 'undefined' &&
        typeof unitPerformancePxConfig.service !== 'undefined' && unitPerformancePxConfig.service !== null && unitPerformancePxConfig.service.name !== 'undefined' &&
        typeof unitPerformancePxConfig.units !== 'undefined' && unitPerformancePxConfig.units !== null && unitPerformancePxConfig.units.length > 0) {
        chartHeading = unitPerformancePxConfig.category.name + ', ' + unitPerformancePxConfig.surveyItem.name + ', ' + unitPerformancePxConfig.service.name
        for (var i = 0; i < unitPerformancePxConfig.units.length; i++) {
          if (unitPerformancePxConfig.units[i].name !== 'undefined') {
            chartHeading += ', ' + unitPerformancePxConfig.units[i].name
          }
        }
      }
      return chartHeading
    }

    function getUnitNameById (pxUnits, unitsSeriesDataKey, isSites) {
      if (isSites) {
        var units = pxUnits.filter(function (item) {
          return item.cssId === unitsSeriesDataKey
        })
      } else {
        var unitId = parseInt(unitsSeriesDataKey.split('-')[0])
        var cssId = parseInt(unitsSeriesDataKey.split('-')[1])
        units = pxUnits.filter(function (item) {
          return item.id === unitId && item.cssId === cssId
        })
      }
      if (units !== undefined && units.length > 0) {
        return units[0].name
      }
      return ''
    }

    function calculateEndState (vm) {
      if (vm.requestTimeout) return {state: widgetState.REQUEST_TIMEOUT}
      if (vm.unitPerformanceResultAvailable === false) {
        return {state: widgetState.NO_DATA_AVAILABLE}
      }
      return {state: widgetState.LOADED}
    }

    function widgetStateIsError (endState) {
      return widgetState.isError(endState.state)
    }

    function getWidgetStateError (endState) {
      return widgetMessage.get(endState.state, endState.data)
    }
  }])

