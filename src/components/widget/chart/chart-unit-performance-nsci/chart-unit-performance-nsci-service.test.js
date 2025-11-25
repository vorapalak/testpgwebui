describe('chart-unit-performance-nsci-service', function(){
  
  var quartersMock = [
    {
      "quarter": {
        "startDate": "2016-10-1",
        "endDate": "2016-12-31"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-D",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2016-7-1",
        "endDate": "2016-9-30"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2016-4-1",
        "endDate": "2016-6-30"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2016-1-1",
        "endDate": "2016-3-31"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2015-10-1",
        "endDate": "2015-12-31"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2015-7-1",
        "endDate": "2015-9-30"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2015-4-1",
        "endDate": "2015-6-30"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    },
    {
      "quarter": {
        "startDate": "2015-1-1",
        "endDate": "2015-3-31"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 10,
          "peerGroupName": "PG-A"
        },
        "value": 30.3
      },
      "unitScores": [
        {
          "unit": {
            "unitId": 1,
            "description": "Unit-A",
            "unitTypeId": 12
          },
          "value": 30.3
        },
        {
          "unit": {
            "unitId": 100,
            "description": "Unit-B",
            "unitTypeId": 12
          },
          "value": 20.3
        },
        {
          "unit": {
            "unitId": 1000,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        },
        {
          "unit": {
            "unitId": 1001,
            "description": "Unit-C",
            "unitTypeId": 12
          },
          "value": 10.3
        }
      ]
    }
  ];

  beforeEach(module('chartUnitPerformanceNsciModule'));
  beforeEach(module(function ($provide) {
    stateSpy = jasmine.createSpyObj('$state', ['go'])
    $provide.value('$state', stateSpy)
  }))

  it('should return peerGroupSeries data', inject(function(unitPerformanceNsciService){
    expect(unitPerformanceNsciService).toBeDefined();
    
    var peerGroupSeries = unitPerformanceNsciService.getPeerGroupSeriesData(quartersMock);
    expect(peerGroupSeries).toEqual([30.3, 30.3, 30.3, 30.3, 30.3, 30.3, 30.3, 30.3]);
  }));


  // it('should return UnitSeriesMap data', inject(function(unitPerformanceNsciService){
  //   expect(unitPerformanceNsciService).toBeDefined();

  //   var unitSeriesMap = unitPerformanceNsciService.getUnitSeriesMap(quartersMock);

  //   expectedResult = new Map();
  //   expectedResult.set(1, {
  //     'label': 'Unit-A',
  //     'scoreList': [30.3, 30.3, 30.3, 30.3, 30.3, 30.3, 30.3, 30.3]
  //   })
  //   expectedResult.set(100, {
  //     'label': 'Unit-B',
  //     'scoreList': [20.3, 20.3, 20.3, 20.3, 20.3, 20.3, 20.3, 20.3]
  //   })
  //   expectedResult.set(1000, {
  //     'label': 'Unit-C',
  //     'scoreList': [10.3, 10.3, 10.3, 10.3, 10.3, 10.3, 10.3, 10.3]
  //   })
  //   expectedResult.set(1001, {
  //     'label': 'Unit-D',
  //     'scoreList': [10.3, 10.3, 10.3, 10.3, 10.3, 10.3, 10.3, 10.3]
  //   })

  //   expect(unitSeriesMap).toEqual(expectedResult);
  // }));


  it('should return UnitIdArray data', inject(function(unitPerformanceNsciService){
    
    var units =  [{
      "cssId": 0,
      "id": 17875,
      "name": "Medical",
      "selected": true,
      "unitTypeId": 3,
    }, {
      "cssId": 0,
      "id": 12,
      "name": "Medical",
      "selected": true,
      "unitTypeId": 3,
    }];
    
    var unitIdArray = unitPerformanceNsciService.getUnitIdArray(units);
    expect(unitIdArray).toEqual([17875,12]);
  }));


  it('should return peerGroupName', inject(function(unitPerformanceNsciService){
    var peerGroupName = unitPerformanceNsciService.getPeerGroupName(quartersMock);
    expect(peerGroupName).toEqual('PG-A');
  }));

  it('should return unit name from units', inject(function(unitPerformanceNsciService){
    expect(unitPerformanceNsciService).toBeDefined();

    var units =  [{
      "cssId": 0,
      "id": 17875,
      "name": "Medical",
      "selected": true,
      "unitTypeId": 3,
    }, {
      "cssId": 0,
      "id": 12,
      "name": "Medical",
      "selected": true,
      "unitTypeId": 3,
    }];

    var unitId= 17875;
    expect(unitPerformanceNsciService.getUnitNameById(units,unitId)).toBeDefined();
    expect(unitPerformanceNsciService.getUnitNameById(units,unitId)).toEqual('Medical');
  }));

  describe('getUnitPerformanceChartConfiguration()', function () {
      var config

          beforeEach(inject(function (unitPerformanceNsciService) {
              config = unitPerformanceNsciService.getUnitPerformanceChartConfiguration()
          }))

      describe('options.exporting.buttons.contextButton.menuItems', function () {
          var menuItems

              beforeEach(function () {
                  menuItems = config.options.exporting.buttons.contextButton.menuItems
              })

          describe('pdf export button', function () {
              var btn

                  beforeEach(function () {
                      btn = menuItems.filter(function (x) {
                          return x.text === 'Create PDF Graph'
                      })[0]
                  })

              it('should exist', function () {
                  expect(btn).toBeDefined()
              })

              it('should navigate to nsci-export state', function () {
                  btn.onclick()
                      expect(stateSpy.go).toHaveBeenCalledWith('nsci-export')
              })
          })
      })
  })

});
