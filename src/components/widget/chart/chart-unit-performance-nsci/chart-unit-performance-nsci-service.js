'use strict';

angular.module('chartUnitPerformanceNsciModule').factory('unitPerformanceNsciService', ['$filter', '$state', function($filter, $state) {
  var unitPerformanceNsciService = {};

  unitPerformanceNsciService.getUnitPerformanceChartConfiguration = function() {
    return getDefaultConfiguration();
  };

  unitPerformanceNsciService.getPeerGroupSeriesData = function(quarters) {
    return getPeerGroupSeriesData(quarters);
  };

  unitPerformanceNsciService.getUnitSeriesMap = function(quarters) {
    return getUnitSeriesMap(quarters);
  };

  unitPerformanceNsciService.getUnitIdArray = function(units) {
    return getUnitIdArray(units);
  };

  unitPerformanceNsciService.getPeerGroupName = function(quarters) {
    return getPeerGroupName(quarters);
  };

  unitPerformanceNsciService.getUnitNameById = function(nsciUnits,unitId) {
    return getUnitNameById(nsciUnits,unitId);
  };

  // Returns default/baseline chart configuration that we will add options to later
  function getDefaultConfiguration() {
    var defaultChartConfiguration;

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
                onclick: function() {
                  this.print();
                }
              },
              {
                  text: 'Create PDF Graph',
                  onclick: function () {
                      $state.go('nsci-export')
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
          },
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
            formatter: function() {
              var yValue = '';
              var currentX = this.value;
              var xIndex = _.findIndex(this.chart.xAxis[0].categories, function(catItem) {
                return catItem == currentX;
              })
              var getY = function(series) {
                if (series == undefined || series.length == 0) {
                  return "";
                }
                _.each(series.points, function(point) {
                  if (point.x == xIndex) {
                    yValue = $filter('twoDecimalPointNumber')(point.y,2);
                  }
                })
                return yValue;
              }
              var dataTable = '<div class="px-unit-performance-chart-data-table"><div>' + this.value + '</div>';
              for (var i = 0; i < this.chart.series.length; i++) {
                dataTable += '<div>' + getY(this.chart.series[i]) + '</div>';
              }
              dataTable += '</div>';
              return dataTable;
            }
          }
        }],
        yAxis: {
          EndOnTick: 100,
          startOnTick: true,
          endOnTick: true,
          title: {
            x: -50,
            enabled: true,
            text: '',
            style: {
              fontWeight: 'normal',
              width: '160px',
            }
          },
          labels: {
            align: 'left',
            x: -20,
            y: 8
          }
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
        loading: false,
      },
      size: {},
      series: []
    };

    return defaultChartConfiguration;
  }

  function getPeerGroupSeriesData(quarters) {
    var peerGroupSeriesData = [];
    _.each(quarters, function(quarter) {
      peerGroupSeriesData.push(quarter.peerGroupScore.value);
    });
    return peerGroupSeriesData;
  }

  function getUnitSeriesMap(quarters) {
    var unitsScoresMap = new Map();

    _.each(quarters, function(quarterItem){
      _.each(quarterItem.unitScores, function(unitScoreItem){
        var unitId = unitScoreItem.unit.unitId; 
        if(unitsScoresMap.get(unitId) == undefined){
          
          var scoreList = [unitScoreItem.value];
          
          unitsScoresMap.set(unitId, {
            'label': unitScoreItem.unit.description,
            'scoreList': scoreList
          });
        
        }else{

          var scoreList = unitsScoresMap.get(unitId).scoreList;
          scoreList.push(unitScoreItem.value);
          
          unitsScoresMap.set(unitId, {
            'label': unitScoreItem.unit.description,
            'scoreList': scoreList
          });

        }
      });
    });

    return unitsScoresMap;
  }

  function getUnitIdArray(units){
    var unitIdsArr = [];
    if (typeof units !== 'undefined' && units !== null) {
      unitIdsArr = units.map(function(units) {
        return units.id;
      });
    }
    return unitIdsArr;
  }

  function getPeerGroupName(quarters) {
    var peerGroup = '';
    if (
        typeof quarters !== 'undefined' &&
        quarters !== null
        ) {
        
      _.some(quarters, function(quarter) {
        if (typeof quarter !== 'undefined' && quarter !== null) {
          if (typeof quarter.peerGroupScore !== 'undefined' && quarter.peerGroupScore !== null)
            peerGroup = quarter.peerGroupScore.peerGroup.peerGroupName;
            return true;
        }
      });
    }
    return peerGroup;
  };

  function getUnitNameById(nsciUnits,unitId){
    var units = _.where(nsciUnits, { "id": unitId });
        if (units != undefined && units.length > 0)
          return units[0].name;
        return "";
  };

  return unitPerformanceNsciService;

}]);
