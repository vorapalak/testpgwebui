describe('chart-unit-performance-px-service', function () {
  var stateSpy,
    _,
    peergroup,
    widgetState,
    widgetMessage,
    target

  var unitSetMock = [
    {
      'quarter': {
        'startDate': '2014-01-01T00:00:00',
        'endDate': '2014-03-01T00:00:00',
        'label': '2014 Q1'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-03-01T00:00:00',
        'endDate': '2014-06-01T00:00:00',
        'label': '2014 Q2'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-06-01T00:00:00',
        'endDate': '2014-09-01T00:00:00',
        'label': '2014 Q3'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-09-01T00:00:00',
        'endDate': '2014-12-01T00:00:00',
        'label': '2014 Q4'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-01-01T00:00:00',
        'endDate': '2015-03-01T00:00:00',
        'label': '2015 Q1'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-03-01T00:00:00',
        'endDate': '2015-06-01T00:00:00',
        'label': '2015 Q2'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-06-01T00:00:00',
        'endDate': '2015-09-01T00:00:00',
        'label': '2015 Q3'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-09-01T00:00:00',
        'endDate': '2015-12-01T00:00:00',
        'label': '2015 Q4'
      },
      'units': [
        {
          'unit': {
            'id': 1075265,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': 1036064,
            'clientServiceSiteId': 1
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 1
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': 1020180,
            'clientServiceSiteId': 2
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    }
  ]

  var siteSetMock = [
    {
      'quarter': {
        'startDate': '2014-01-01T00:00:00',
        'endDate': '2014-03-01T00:00:00',
        'label': '2014 Q1'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-03-01T00:00:00',
        'endDate': '2014-06-01T00:00:00',
        'label': '2014 Q2'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-06-01T00:00:00',
        'endDate': '2014-09-01T00:00:00',
        'label': '2014 Q3'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2014-09-01T00:00:00',
        'endDate': '2014-12-01T00:00:00',
        'label': '2014 Q4'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-01-01T00:00:00',
        'endDate': '2015-03-01T00:00:00',
        'label': '2015 Q1'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-03-01T00:00:00',
        'endDate': '2015-06-01T00:00:00',
        'label': '2015 Q2'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-06-01T00:00:00',
        'endDate': '2015-09-01T00:00:00',
        'label': '2015 Q3'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    },
    {
      'quarter': {
        'startDate': '2015-09-01T00:00:00',
        'endDate': '2015-12-01T00:00:00',
        'label': '2015 Q4'
      },
      'units': [
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 1
          },
          'surveyCount': 10,
          'value': 78.6,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 2
          },
          'surveyCount': 11,
          'value': 82.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 3
          },
          'surveyCount': 12,
          'value': 66.4,
          'type': 1
        },
        {
          'unit': {
            'id': null,
            'clientServiceSiteId': 4
          },
          'surveyCount': 13,
          'value': 82.4,
          'type': 1
        }
      ]
    }
  ]

  var peerGroupSetMock = [
    {
      'quarter': {
        'startDate': '2014-01-01T00:00:00',
        'endDate': '2014-03-01T00:00:00',
        'label': '2014 Q1'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2014-03-01T00:00:00',
        'endDate': '2014-06-01T00:00:00',
        'label': '2014 Q2'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2014-06-01T00:00:00',
        'endDate': '2014-09-01T00:00:00',
        'label': '2014 Q3'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2014-09-01T00:00:00',
        'endDate': '2014-12-01T00:00:00',
        'label': '2014 Q4'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2015-01-01T00:00:00',
        'endDate': '2015-03-01T00:00:00',
        'label': '2015 Q1'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2015-01-01T00:00:00',
        'endDate': '2015-03-01T00:00:00',
        'label': '2015 Q2'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 74.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2015-06-01T00:00:00',
        'endDate': '2015-09-01T00:00:00',
        'label': '2015 Q3'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 77.5,
        'type': 1
      }
    },
    {
      'quarter': {
        'startDate': '2015-09-01T00:00:00',
        'endDate': '2015-12-01T00:00:00',
        'label': '2015 Q4'
      },
      'peerGroupScore': {
        'peerGroup': {
          'id': 0
        },
        'entityCount': 23,
        'value': 78.5,
        'type': 1
      }
    }
  ]

  var unitPerformancePxConfigMock = {
    'widgetTypeId': 10,
    'benchmark': { 'id': 1, 'name': 'Adult Specialties' },
    'category': { 'name': 'Adequacy of Resources Staffing', 'id': 12, 'order': 2 },
    'service': { 'id': 3, 'name': 'Ambulatory Surgery', 'serviceAbbreviation': 'AS' },
    'surveyItem': { 'id': 16570, 'name': 'Degree staff worked together', 'serviceId': 3, 'surveyItemOrder': 2, 'surveyItemTypeId': 3, 'variableName': 'F59' },
    'units': [{'cssId': 12, 'disabled': false, 'id': 17875, 'name': 'CARDCATH', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 15, 'disabled': false, 'id': 12375, 'name': 'ASC', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 15, 'disabled': false, 'id': 12376, 'name': 'SURG', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 17, 'disabled': false, 'id': 12376, 'name': 'ANXX', 'selected': true, 'unitTypeId': 3}]
  }

  var unitPerformancePxSitesConfigMock = {
    'widgetTypeId': 10,
    'benchmark': { 'id': 1, 'name': 'Adult Specialties' },
    'category': { 'name': 'Adequacy of Resources Staffing', 'id': 12, 'order': 2 },
    'service': { 'id': 3, 'name': 'Ambulatory Surgery', 'serviceAbbreviation': 'AS' },
    'surveyItem': { 'id': 16570, 'name': 'Degree staff worked together', 'serviceId': 3, 'surveyItemOrder': 2, 'surveyItemTypeId': 3, 'variableName': 'F59' },
    'units': [{'cssId': 12, 'disabled': false, 'id': 17875, 'name': 'WCC', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 15, 'disabled': false, 'id': 12375, 'name': 'GI', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 16, 'disabled': false, 'id': 12376, 'name': 'PROCEN', 'selected': true, 'unitTypeId': 3},
                     {'cssId': 17, 'disabled': false, 'id': 12377, 'name': 'ASC', 'selected': true, 'unitTypeId': 3}]
  }

  beforeEach(module('chartUnitPerformancePxModule.service'))
  beforeEach(module(function ($provide) {
    stateSpy = jasmine.createSpyObj('$state', ['go'])
    peergroup = jasmine.createSpyObj('peergroup', ['getPeerGroupNFromData', 'hasNLessThanMinimumN'])
    widgetState = jasmine.createSpyObj('widgetState', ['isError'])
    widgetMessage = jasmine.createSpyObj('widgetMessage', ['get'])
    _ = jasmine.createSpyObj('_', ['where', 'findIndex', 'each'])

    $provide.value('$state', stateSpy)
    $provide.value('_', _)
    $provide.value('widgetState', peergroup)
    $provide.value('widgetState', widgetState)
    $provide.value('widgetMessage', widgetMessage)

    peergroup.hasNLessThanMinimumN.and.returnValue(false)
  }))

  beforeEach(inject(function (unitPerformancePxService) {
    target = unitPerformancePxService
  }))

  it('should return unitCssPairs', inject(function (unitPerformancePxService) {
    expect(unitPerformancePxService).toBeDefined()
    expect(unitPerformancePxService.getUnitCssPairs(unitPerformancePxConfigMock.units)).toBeDefined()

    var unitsResult = unitPerformancePxService.getUnitCssPairs(unitPerformancePxConfigMock.units)

    var expectedResult = [{'CssId': 12, 'UnitId': 17875},
                          {'CssId': 15, 'UnitId': 12375},
                          {'CssId': 15, 'UnitId': 12376},
                          {'CssId': 17, 'UnitId': 12376}]

    expect(unitsResult).toEqual(expectedResult)
  }))

  // it('should return unit series data', inject(function (unitPerformancePxService) {
  //   expect(unitPerformancePxService).toBeDefined()

  //   var isSites = false

  //   expect(unitPerformancePxService.getUnitSeriesData(unitSetMock, isSites)).toBeDefined()

  //   var unitsResult = unitPerformancePxService.getUnitSeriesData(unitSetMock, isSites)

  //   var expectedResult = new Map()

  //   expectedResult.set('1075265-1', [78.6, 78.6, 78.6, 78.6, 78.6, 78.6, 78.6, 78.6])
  //   expectedResult.set('1036064-1', [82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4])
  //   expectedResult.set('1020180-1', [66.4, 66.4, 66.4, 66.4, 66.4, 66.4, 66.4, 66.4])
  //   expectedResult.set('1020180-2', [82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4])

  //   expect(unitsResult).toEqual(expectedResult)
  // }))

  // it('should return site series data', inject(function (unitPerformancePxService) {
  //   expect(unitPerformancePxService).toBeDefined()

  //   var isSites = true

  //   expect(unitPerformancePxService.getUnitSeriesData(siteSetMock, isSites)).toBeDefined()

  //   var unitsResult = unitPerformancePxService.getUnitSeriesData(siteSetMock, isSites)

  //   var expectedResult = new Map()

  //   expectedResult.set(1, [78.6, 78.6, 78.6, 78.6, 78.6, 78.6, 78.6, 78.6])
  //   expectedResult.set(2, [82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4])
  //   expectedResult.set(3, [66.4, 66.4, 66.4, 66.4, 66.4, 66.4, 66.4, 66.4])
  //   expectedResult.set(4, [82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4, 82.4])

  //   expect(unitsResult).toEqual(expectedResult)
  // }))

  it('should return peerGroup series data', inject(function (unitPerformancePxService) {
    var expected = [
      {y: 74.5, label: '2014 Q1', name: '74.50', peergroupN: ''}
    ]
    expect(unitPerformancePxService).toBeDefined()
    expect(unitPerformancePxService.getPeerGroupSeriesData(peerGroupSetMock)).toBeDefined()
    var peerGroupsResult = unitPerformancePxService.getPeerGroupSeriesData([peerGroupSetMock[0]])

    expect(peerGroupsResult).toEqual(expected)
  }))

  it('should return chart heading', inject(function (unitPerformancePxService) {
    expect(unitPerformancePxService).toBeDefined()
    expect(unitPerformancePxService.setChartHeading(unitPerformancePxConfigMock)).toBeDefined()

    var chartHeading = unitPerformancePxService.setChartHeading(unitPerformancePxConfigMock)

    var expectedChartHeading = 'Adequacy of Resources Staffing, Degree staff worked together, Ambulatory Surgery, CARDCATH, ASC, SURG, ANXX'

    expect(chartHeading).toEqual(expectedChartHeading)
  }))

  it('should return unit name from units', inject(function (unitPerformancePxService) {
    expect(unitPerformancePxService).toBeDefined()

    var unitId = '12376-15'
    var isSites = false

    expect(unitPerformancePxService.getUnitNameById(unitPerformancePxConfigMock.units, unitId, isSites)).toBeDefined()

    var unitName = unitPerformancePxService.getUnitNameById(unitPerformancePxConfigMock.units, unitId, isSites)

    expect(unitName).toEqual('SURG')
  }))

  it('should return site name from sites', inject(function (unitPerformancePxService) {
    expect(unitPerformancePxService).toBeDefined()

    var cssId = 12
    var isSites = true

    expect(unitPerformancePxService.getUnitNameById(unitPerformancePxSitesConfigMock.units, cssId, isSites)).toBeDefined()

    var unitName = unitPerformancePxService.getUnitNameById(unitPerformancePxSitesConfigMock.units, cssId, isSites)

    expect(unitName).toEqual('WCC')
  }))

  describe('getUnitPerformanceChartConfiguration()', function () {
    var config

    beforeEach(inject(function (unitPerformancePxService) {
      config = unitPerformancePxService.getUnitPerformanceChartConfiguration()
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

        it('should navigate to px-export state', function () {
          btn.onclick()
          expect(stateSpy.go).toHaveBeenCalledWith('px-export')
        })
      })
    })
  })

  describe('widgetStateIsError (endState)', function () {
    var endState = {state: ''}
    var returnAssert = {isError: false}
    var returnValue
    beforeEach(function () {
      widgetState.isError.and.returnValue(returnAssert)
      returnValue = target.widgetStateIsError(endState)
    })
    it('the widgetState.isError should be called with state', function () {
      expect(returnValue).toBe(returnAssert)
      expect(widgetState.isError).toHaveBeenCalledWith(endState.state)
    })
  })

  describe('getWidgetStateError (endState)', function () {
    var returnAssert = 'there is any error on widget'
    var returnValue
    var endState = {state: ''}
    beforeEach(function () {
      widgetMessage.get.and.returnValue(returnAssert)
      returnValue = target.getWidgetStateError(endState)
    })
    it('the widgetState.get should be called with state', function () {
      expect(widgetMessage.get).toHaveBeenCalledWith(endState.state, endState.data)
      expect(returnValue).toBe(returnAssert)
    })
  })

  describe('calculateEndState (vm)', function () {
    var endData

    beforeEach(function () {
      endData = {state: ''}
    })

    describe('when widgetState has requestTimeout', function () {
      var vm = { requestTimeout: true }
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.REQUEST_TIMEOUT
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be REQUEST_TIMEOUT', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has no unitPerformanceResultAvailable ', function () {
      var vm = {unitPerformanceResultAvailable: false}
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.NO_DATA_AVAILABLE
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be NO_DATA_AVAILABLE', function () {
        expect(returnValue).toEqual(endData)
      })
    })

    describe('when widgetState has survey data is available', function () {
      var vm = {hasSitesOnPermissions: true, surveyDataAvailable: true}
      var returnValue
      beforeEach(function () {
        endData.state = widgetState.LOADED
        returnValue = target.calculateEndState(vm)
      })
      it('the endData state should be LOADED', function () {
        expect(returnValue).toEqual(endData)
      })
    })
  })
})
