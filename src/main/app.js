'use strict'

var app = angular.module('irp-webui',
  [
      // vendor
    'ui.router',
    'angular-loading-bar',
    'ngStorage',
    'ui.bootstrap',
    'angular-google-analytics',

      // core
    'utilityModule',
    'headerModule',
    'footerModule',
    'leftBarModule',
    'httpInterceptorModule',
    'siteLabelModule',

      // visual components
    'boardModule',
    'staticBoardModule',
    'loginModule',
    'logoutModule',
    'globalMessagesModule',
    'accountSelectModule',
    'staticBoardMenuModule',
    'licenseAgreementModule',
    'licenseAgreementErrorPageModule',

      // widget
    'widgetModule',

      // widget creation
    'widgetCreateModule',

      // static widget
    'staticWidgetModule',

      // functional components
    'apiFactory',
    'userProfileModule',
    'inactivityModule',

    'dateInputModule',
    'datePickerModule',
    'calendarModule',
    'heartBeatModule',
    'multiservicewindowModule',
    'nurseRolesModule',
    'export',
  ])

app.config([
  '$stateProvider',
  '$urlRouterProvider',
  '$httpProvider',
  '$animateProvider',
  'AnalyticsProvider',

  function (
            $stateProvider,
            $urlRouterProvider,
            $httpProvider,
            $animateProvider
            , AnalyticsProvider
           ) {
    $urlRouterProvider.otherwise('/login')

  // Enable CORS
    $httpProvider.defaults.useXDomain = true
    delete $httpProvider.defaults.headers.common['X-Requested-With']

  // Only Apply ngAnimate to elements with class of animate included
  // This is added to prevent ng-hide flicker effect on IE (Recently found in SDT show hide buttons)
    $animateProvider.classNameFilter(/animate/)

  // Google Analytics // Refer to https://github.com/revolunet/angular-google-analytics
  // implement tracking code
    AnalyticsProvider.setAccount('UA-39099721-8')

  // track all routes
    AnalyticsProvider.trackPages(true)
  }])

app.run(['Analytics', function (Analytics) {}])
