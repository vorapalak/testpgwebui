describe('chart-unit-performance-nsat-service', function() {

  var categoriesMock = [{ "name": "Adequacy of Resources  Staffing", "id": 12 },
    { "name": "Autonomy", "id": 13 },
    { "name": "Fundamentals of Quality Nursing Care", "id": 16 },
    { "name": "Interprofessional Relationships", "id": 11 }
  ];

  var unitsMock = [{ "id": 1111, "name": "Adult Critical Psychiatric" },
    { "id": 2222, "name": "Adult Critical SpecialCare" },
    { "id": 3333, "name": "Adult Critical Surgical" },
    { "id": 4444, "name": "Adult Critical Medical" }
  ];

  var categoriesDataMock = {
    "categories": [{
      "measureScores": [{
        "measure": {
          "measureId": 538,
          "description": "PES-Adequate support services allow me to spend time with my patients"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.7
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.3
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.2
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 539,
          "description": "PES-Enough time and opportunity to discuss patient care problems with other nurses"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.8
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.5
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.3
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.8
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 540,
          "description": "PES-Enough registered nurses to provide quality patient care"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.6
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.7
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.4
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.4
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 541,
          "description": "PES-Enough staff to get the work done"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.5
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.1
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 1.9
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.1
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }],
      "measure": {
        "measureId": 210,
        "description": "Staffing and Resource Adequacy"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 1003,
          "peerGroupName": "Non-Teaching Facilities"
        },
        "value": 2.7
      },
      "unitScores": [{
        "unit": {
          "unitId": 3126,
          "description": "4A-Orthopedics",
          "unitTypeId": 0
        },
        "value": 2.4
      }, {
        "unit": {
          "unitId": 3127,
          "description": "5W-Surgical",
          "unitTypeId": 0
        },
        "value": 2.2
      }, {
        "unit": {
          "unitId": 52908,
          "description": "4W-Med-Surg Trauma",
          "unitTypeId": 0
        },
        "value": 2.4
      }, {
        "unit": {
          "unitId": 52909,
          "description": "4W-Med-Surg Trauma",
          "unitTypeId": 0
        },
        "value": 2.4
      }]
    }, {
      "measureScores": [{
        "measure": {
          "measureId": 1038,
          "description": "PES-Adequate support services allow me to spend time with my patients2"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.7
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.3
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.2
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 1039,
          "description": "Professional Development"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.8
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.5
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.3
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.8
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 1040,
          "description": "PES-Enough registered nurses to provide quality patient care2"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.6
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.7
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 2.4
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.4
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }, {
        "measure": {
          "measureId": 1041,
          "description": "PES-Enough staff to get the work done2"
        },
        "peerGroupScore": {
          "peerGroup": {
            "peerGroupId": 1003,
            "peerGroupName": "Non-Teaching Facilities"
          },
          "value": 2.5
        },
        "unitScores": [{
          "unit": {
            "unitId": 3126,
            "description": "4A-Orthopedics",
            "unitTypeId": 0
          },
          "value": 2.1
        }, {
          "unit": {
            "unitId": 3127,
            "description": "5W-Surgical",
            "unitTypeId": 0
          },
          "value": 1.9
        }, {
          "unit": {
            "unitId": 52908,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.1
        }, {
          "unit": {
            "unitId": 52909,
            "description": "4W-Med-Surg Trauma",
            "unitTypeId": 0
          },
          "value": 2.5
        }]
      }],
      "measure": {
        "measureId": 1010,
        "description": "Staffing and Resource Adequacy2"
      },
      "peerGroupScore": {
        "peerGroup": {
          "peerGroupId": 1003,
          "peerGroupName": "Non-Teaching Facilities"
        },
        "value": 2.7
      },
      "unitScores": [{
        "unit": {
          "unitId": 3126,
          "description": "4A-Orthopedics",
          "unitTypeId": 0
        },
        "value": 2.4
      }, {
        "unit": {
          "unitId": 3127,
          "description": "5W-Surgical",
          "unitTypeId": 0
        },
        "value": 2.2
      }, {
        "unit": {
          "unitId": 52908,
          "description": "4W-Med-Surg Trauma",
          "unitTypeId": 0
        },
        "value": 2.4
      }, {
        "unit": {
          "unitId": 52909,
          "description": "4W-Med-Surg Trauma",
          "unitTypeId": 0
        },
        "value": 2.4
      }]
    }]
  }

  var unitScoresDataMock = new Map();
  unitScoresDataMock.set(3126, [{ "description": "4A-Orthopedics", "value": 2.4, "measure": "Staffing and Resource Adequacy", "drilldown": "u210-3126" },
    { "description": "4A-Orthopedics", "value": 2.4, "measure": "Staffing and Resource Adequacy2", "drilldown": "u1010-3126" }
  ]);
  unitScoresDataMock.set(3127, [{ "description": "5W-Surgical", "value": 2.2, "measure": "Staffing and Resource Adequacy", "drilldown": "u210-3127" },
    { "description": "5W-Surgical", "value": 2.2, "measure": "Staffing and Resource Adequacy2", "drilldown": "u1010-3127" }
  ]);
  unitScoresDataMock.set(52908, [{ "description": "4W-Med-Surg Trauma", "value": 2.4, "measure": "Staffing and Resource Adequacy", "drilldown": "u210-52908" },
    { "description": "4W-Med-Surg Trauma", "value": 2.4, "measure": "Staffing and Resource Adequacy2", "drilldown": "u1010-52908" }
  ]);
  unitScoresDataMock.set(52909, [{ "description": "4W-Med-Surg Trauma", "value": 2.4, "measure": "Staffing and Resource Adequacy", "drilldown": "u210-52909" },
    { "description": "4W-Med-Surg Trauma", "value": 2.4, "measure": "Staffing and Resource Adequacy2", "drilldown": "u1010-52909" }
  ])

  beforeEach(module('chartUnitPerformanceNsatModule'));

  beforeEach(inject(function(_chartUnitPerformanceNsatService_) {
    var chartUnitPerformanceNsatService = _chartUnitPerformanceNsatService_;
  }));

  it('should return category ids from categories', inject(function(chartUnitPerformanceNsatService) {
    expect(chartUnitPerformanceNsatService).toBeDefined();
    expect(chartUnitPerformanceNsatService.getCategoryIds(categoriesMock)).toBeDefined();
    expect(chartUnitPerformanceNsatService.getCategoryIds(categoriesMock)).toEqual([12, 13, 16, 11]);
  }));

  it('should return unit ids from units', inject(function(chartUnitPerformanceNsatService) {
    expect(chartUnitPerformanceNsatService).toBeDefined();
    expect(chartUnitPerformanceNsatService.getUnitIds(unitsMock)).toBeDefined();
    expect(chartUnitPerformanceNsatService.getUnitIds(unitsMock)).toEqual([1111, 2222, 3333, 4444]);
  }));

  it('should parse unit performance nsat data', inject(function(chartUnitPerformanceNsatService) {
    expect(chartUnitPerformanceNsatService).toBeDefined();
    expect(chartUnitPerformanceNsatService.parseUnitPerformanceNsatData(categoriesDataMock.categories)).toBeDefined();
    var result = chartUnitPerformanceNsatService.parseUnitPerformanceNsatData(categoriesDataMock.categories);
    var expectedResult = {
      "measures": ["Staffing and Resource Adequacy",
        "Staffing and Resource Adequacy2"
      ],
      "unitScores": unitScoresDataMock,
      "peerGroupScore": [{ "peerGroupId": 1003, "peerGroupName": "Non-Teaching Facilities", "value": 2.7, "measure": "Staffing and Resource Adequacy", "drilldown": "p210-1003" },
        { "peerGroupId": 1003, "peerGroupName": "Non-Teaching Facilities", "value": 2.7, "measure": "Staffing and Resource Adequacy2", "drilldown": "p1010-1003" }
      ]
    };
    expect(result.measures).toEqual(expectedResult.measures);
    expect(result.unitScores).toEqual(expectedResult.unitScores);
    expect(result.peerGroupScore).toEqual(expectedResult.peerGroupScore);
  }));

  it('should get peergroup name from unit performance nsat api response', inject(function(chartUnitPerformanceNsatService) {
    expect(chartUnitPerformanceNsatService).toBeDefined();
    expect(chartUnitPerformanceNsatService.getPeerGroup(categoriesDataMock)).toBeDefined();
    expect(chartUnitPerformanceNsatService.getPeerGroup(categoriesDataMock.categories)).toEqual('Non-Teaching Facilities');
  }));

  it('should return unit name from units', inject(function(chartUnitPerformanceNsatService){
    expect(chartUnitPerformanceNsatService).toBeDefined();

    var unitId = 3333;

    expect(chartUnitPerformanceNsatService.getUnitNameById(unitsMock,unitId)).toBeDefined();
    expect(chartUnitPerformanceNsatService.getUnitNameById(unitsMock,unitId)).toEqual('Adult Critical Surgical');
  }));

});
