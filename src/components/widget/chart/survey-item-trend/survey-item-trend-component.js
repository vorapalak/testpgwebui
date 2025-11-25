'use strict'

angular.module('chart.surveyItemTrend.component', [
  'chart.surveyItemTrend.service',
  'chart.surveyItemTrend.configuration'
]).component('chartSurveyItemTrend', {
  templateUrl: 'components/widget/chart/survey-item-trend/survey-item-trend.html',
  bindings: {
    'widgetId': '@',
    'chartTypeId': '@',
    'widgetDetail': '<'
  },
  controllerAs: 'vm',
  controller: [
    'jQuery',
    '_',
    '$q',
    '$scope',
    '$interval',
    'chartDataApi',
    'surveyItemTrendService',
    '$sessionStorage',
    '$filter',
    'metrics',
    'surveyItemTrendConfiguration',
    'siteLabel',
    'widgetState',
    'widgetMessage',
    surveyItemTrendController
  ]
})

function surveyItemTrendController (
  $,
  _,
  $q,
  $scope,
  $interval,
  chartDataApi,
  surveyItemTrendService,
  $sessionStorage,
  $filter,
  metrics,
  surveyItemTrendConfiguration,
  siteLabel,
  widgetState,
  widgetMessage
) {
  var vm = this

  vm.errorMessage = null
  vm.surveyDataAvailable = true
  vm.requestTimeout = false

  vm.checkForErrors = checkForErrors

  vm.$onInit = function () {
    setElementIds()

    $interval(function () {
      var chart = $('#chart' + vm.widgetId).highcharts()
      if (chart) {
        chart.reflow()
      }
    }, 1000)

    vm.serviceName = ''

    vm.getWidgetMetaData = function () {
      var thisDashboardId = $sessionStorage.currentBoardId
      var thisBoardObject = _.find($sessionStorage.boards, {
        'dashboardId': thisDashboardId
      })

      _.each(thisBoardObject.widgets, function (widget, index) {
        console.log(JSON.stringify(widget.configuration))

        if (widget.configuration.widgetId == vm.widgetId) { // eslint-disable-line eqeqeq
          vm.widgetConfiguration = widget.configuration
        }
      })

      var deferred = $q.defer()
      deferred.notify('Setting chart metadata')

      if (surveyItemTrendService.getSiTrendWidgetConfiguration()) {
        vm.widgetConfiguration = surveyItemTrendService.getSiTrendWidgetConfiguration()
        deferred.resolve('Widget config succesfully set ')
      } else {
        deferred.reject()
      }
      return deferred.promise
    }

    vm.getDefaultChartConfiguration = function () {
      var deferred = $q.defer()

      deferred.notify('Setting chart configuration')

      if (surveyItemTrendService.getSurveyItemConfiguration()) {
        vm.chartConfiguration = surveyItemTrendService.getSurveyItemConfiguration()

        deferred.resolve('Chart configuration succesfully set')
      } else {
        deferred.reject('failed')
      }
      return deferred.promise
    }

    var configureWidgetMetadataPromise = vm.getWidgetMetaData()
    var configureChartPromise = vm.getDefaultChartConfiguration()

    $q.all([configureWidgetMetadataPromise, configureChartPromise]).then(function (data) {
      vm.processChartData().finally(checkForErrors)
    }, function (error) {
      console.log('Error', error)
    }, function (update) {
      console.log('Update', update)
    })

    vm.processChartData = function () {
      return chartDataApi.getChartDataByWidgetId({
        'widgetId': vm.widgetId
      }).$promise.then(function (data) {
        vm.siteLabel = siteLabel.extractSiteLabel(data.response.widgetDetail)
        vm.hasSitesOnPermissions = data.response.widgetDetail.hasSitesOnPermissions
        surveyItemTrendConfiguration(vm, data.response.results, data.response.widgetDetail)
      }, function (error) {
        console.log('Chart API Call Error', error)
        if (error.status === 408) {
          vm.requestTimeout = true
          surveyItemTrendConfiguration(vm, error.data.response.results, error.data.response.widgetDetail)
        }
      })
    }

    // can't be called until the chart is loaded since it is checking chart series data
    // we have to do it this way to keep synch with chart series data
    vm.setCustomLegendItems = function (series) {
      if (!series.length) return
      vm.pgQuestions = []
      vm.cahpsQuestions = []

      _.each(series, function (serie) {
        if (serie.surveyItemType.search('PG') >= 0) {
          vm.pgQuestions.push({
            'name': serie.name,
            'selected': true,
            'color': 'black',
            'surveyItemType': serie.surveyItemType
          })
        }

        if (serie.surveyItemType.search('CAHPS') >= 0 || serie.surveyItemType.search('Global') >= 0) {
          vm.cahpsQuestions.push({
            'name': serie.name,
            'selected': true,
            'color': 'black',
            'surveyItemType': serie.surveyItemType
          })
        }
      })

      vm.pgQuestions = _.uniq(vm.pgQuestions, function (pgQuestion, key, name) {
        return pgQuestion.name
      })

      vm.cahpsQuestions = _.uniq(vm.cahpsQuestions, function (cahpsQuestion, key, name) {
        return cahpsQuestion.name
      })
    }

    vm.setCustomLegendItemsNoChartData = function (widgetDetail) {
      vm.pgQuestions = []
      vm.cahpsQuestions = []

      if (widgetDetail) {
        if (widgetDetail.isSurveyItemOverallSelected === true) {
          vm.pgQuestions.push({
            'name': 'PG Overall',
            'color': 'black',
            'surveyItemType': 'PG Survey Item'
          })
        }
        if (widgetDetail.isSurveyItemGlobalSelected === true) {
          vm.cahpsQuestions.push({
            'name': 'CAHPS Global',
            'color': 'black',
            'surveyItemType': 'CAHPS Global Question'
          })
        }
        if (widgetDetail.surveyItemSections) {
          var surveyItemSectionsList = widgetDetail.surveyItemSections
          _.each(surveyItemSectionsList, function (surveyItemSection) {
            if (surveyItemSection.surveyItemSectionTypeName.search('PG') >= 0) {
              vm.pgQuestions.push({
                'name': surveyItemSection.itemName,
                'color': 'black',
                'surveyItemType': surveyItemSection.surveyItemSectionTypeName
              })
            }
            if (surveyItemSection.surveyItemSectionTypeName.search('CAHPS') >= 0) {
              vm.cahpsQuestions.push({
                'name': surveyItemSection.itemName,
                'color': 'black',
                'surveyItemType': surveyItemSection.surveyItemSectionTypeName
              })
            }
          })
        }
        if (widgetDetail.surveyItems) {
          var surveyItemsList = widgetDetail.surveyItems
          _.each(surveyItemsList, function (surveyItem) {
            if (surveyItem.surveyItemType.search('Press Ganey') >= 0) {
              vm.pgQuestions.push({
                'name': surveyItem.itemName,
                'color': 'black',
                'surveyItemType': surveyItem.surveyItemType
              })
            }
            if (surveyItem.surveyItemType.search('CAHPS') >= 0) {
              vm.cahpsQuestions.push({
                'name': surveyItem.itemName,
                'color': 'black',
                'surveyItemType': surveyItem.surveyItemType
              })
            }
          })
        }

        vm.pgQuestions = _.uniq(vm.pgQuestions, function (pgQuestion, key, name) {
          return pgQuestion.name
        })

        vm.cahpsQuestions = _.uniq(vm.cahpsQuestions, function (cahpsQuestion, key, name) {
          return cahpsQuestion.name
        })
      }
    }

    $scope.cahpsPopover = {
      animation: true,
      templateUrl: 'components/widget/chart/survey-item-trend/cahpsPopover.html',
      placement: 'auto left'
    }

    $scope.pgPopover = {
      animation: true,
      placement: 'auto left',
      templateUrl: 'components/widget/chart/survey-item-trend/pgPopover.html'
    }

    $scope.toggleQuestion = function (question) {
      var chart = $('#chart' + vm.widgetId).highcharts()
      surveyItemTrendService.showHideQuestionInChart(chart, question)
    }
  }

  function checkForErrors () {
    var endState = surveyItemTrendService.calculateEndState(vm)

    if (!widgetState.isError(endState.state)) return

    vm.errorMessage = widgetMessage.get(endState.state, endState.data)
  }

  function setElementIds () {
    angular.element(document.getElementById('chart')).attr('id', 'chart' + vm.widgetId)
    angular.element(document.getElementById('chart-meta-wrapper')).attr('id', 'chart-meta-wrapper' + vm.widgetId)
    angular.element(document.getElementById('scent-wrapper')).attr('id', 'scent-wrapper' + vm.widgetId)
    angular.element(document.getElementById('chevron-column')).attr('id', 'chevron-column' + vm.widgetId)
    angular.element(document.getElementById('material-icons')).attr('id', 'material-icons' + vm.widgetId)
  }
}
