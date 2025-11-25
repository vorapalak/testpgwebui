// Karma configuration
// Generated on Fri May 27 2016 11:22:29 GMT-0500 (Central Daylight Time)

module.exports = function (config) {
  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',

    // frameworks to use
    // available frameworks: https://npmjs.org/browse/keyword/karma-adapter
    frameworks: ['jasmine'],

    // list of files / patterns to load in the browser
    files: [
      'src/vendor/jquery/dist/jquery.js',
      'src/vendor/underscore/underscore.js',
      'src/vendor/natural-sort/dist/natural-sort.js',
      'src/vendor/angular/angular.js',
      'src/vendor/angular-mocks/angular-mocks.js',
      'src/vendor/angular-animate/angular-animate.js',
      'src/vendor/angular-bootstrap/ui-bootstrap-tpls.js',
      'src/vendor/javascript-detect-element-resize/detect-element-resize.js',
      'src/vendor/angular-gridster/src/angular-gridster.js',
      'src/vendor/angular-loading-bar/build/loading-bar.js',
      'src/vendor/angular-messages/angular-messages.js',
      'src/vendor/angular-resource/angular-resource.js',
      'src/vendor/angular-ui-router/release/angular-ui-router.js',
      'src/vendor/bootstrap-sass/assets/javascripts/bootstrap.js',
      'src/vendor/ngstorage/ngStorage.js',
      'src/vendor/ng-idle/angular-idle.js',
      'src/vendor/angular-ui-grid/ui-grid.js',
      'src/vendor/placeholders/dist/placeholders.js',
      'src/vendor/moment/moment.js',
      'src/vendor/jquery.inputmask/dist/jquery.inputmask.bundle.js',

      'src/lib/highcharts.js',
      'src/lib/highcharts-ng.min.js',
      'src/lib/highcharts-more.js',

      'src/lib/ivh-treeview-custom.js',

      'src/main/app.js',
      'src/main/config.js',
      'src/components/utilities/**/*!(.test).js',

      'src/components/api-factory/**/*!(.test).js',

      'src/components/api-factory/nsci-*.js',
      'src/components/api-factory/ndnqi-*.js',
      'src/components/api-factory/engagement-*.js',

      'src/components/heart-beat/heart-beat-module.js',
      'src/components/static-board-api-factory/chart-nps-data-api.js',
      'src/components/static-board-api-factory/static-dashboard-api.js',
      'src/components/static-board-api-factory/magnet-service-api.js',

      'src/components/account-select/account-select.js',
      'src/components/account-select/account-select-service.js',

      'src/components/user-profile/user-profile.js',
      'src/components/inactivity/inactivity-module.js',
      'src/components/inactivity/inactivity-service.js',

      'src/components/header/header.js',
      'src/components/left-bar/left-bar.js',

      'src/components/board/board-module.js',
      'src/components/board/board-service.js',
      'src/components/board/board-view/board-view-controller.js',
      'src/components/board/board-create/board-create-controller.js',
      'src/components/board/board-toolbar/board-toolbar.js',
      'src/components/board/board-naming/board-naming.js',
      'src/components/board/board-delete-confirm/board-delete-confirm-module.js',
      'src/components/board/board-delete-confirm/board-delete-confirm-controller.js',

      'src/components/static-board/static-board-menu/static-board-menu.js',
      'src/components/static-board/static-board-module.js',
      'src/components/static-board/static-board-service.js',
      'src/components/static-board/static-board-view/static-board-view-controller.js',

      'src/components/static-widget/static-widget-module.js',
      'src/components/static-widget/static-widget-service.js',
      'src/components/static-widget/static-widget-directive.js',

      'src/components/static-widget/static-widget-header/static-widget-header-module.js',
      'src/components/static-widget/static-widget-header/static-widget-header-service.js',
      'src/components/static-widget/static-widget-header/static-widget-header-directive.js',

      'src/components/login-page/login-page.js',
      'src/components/logout-page/logout-page.js',
      'src/components/widget/widget-module.js',
      'src/components/widget/widget-service.js',

      'src/components/widget/widget-delete-confirm/widget-delete-confirm-module.js',
      'src/components/widget/widget-delete-confirm/widget-delete-confirm-controller.js',

      'src/components/widget/widget-scent/widget-scent-module.js',
      'src/components/widget/widget-scent/widget-scent-controller.js',
      'src/components/widget/widget-scent/widget-scent-component.js',
      'src/components/widget/widget-scent/widget-scent-service.js',

      'src/components/widget/widget-metadata/widget-metadata-module.js',
      'src/components/widget/widget-metadata/widget-metadata-directive.js',
      'src/components/widget/widget-metadata/widget-metadata-service.js',
      'src/components/widget/widget-chart/widget-chart-module.js',
      'src/components/widget/widget-chart/widget-chart-directive.js',
      'src/components/widget/widget-chart/widget-chart-service.js',

      'src/components/widget/widget-custom-legend/widget-custom-legend-module.js',
      'src/components/widget/widget-custom-legend/widget-custom-legend-directive.js',
      'src/components/widget/widget-custom-legend/widget-custom-legend-service.js',

      'src/components/widget/chart/charts-module.js',
      'src/components/widget/chart/charts-service.js',
      'src/components/widget/chart/charts-directive.js',
      'src/components/widget/chart/common/**/*!(.test).js',

      'src/components/widget/chart/survey-item-trend/**/*!(.test).js',

      'src/components/widget/chart/survey-item-comparison/**/*!(.test).js',

      'src/components/widget/chart/breakout-comparison/*!(.test).js',

      'src/components/widget/chart/scorecard-tile/*!(.test).js',

      'src/components/widget/chart/summary-data-table/*!(.test).js',

      'src/components/widget/chart/greatest-increases-decreases/**/*!(.test).js',

      'src/components/widget/chart/radial/radials-container-module.js',
      'src/components/widget/chart/radial/radials-container-directive.js',
      'src/components/widget/chart/radial/radials-container-controller.js',

      'src/components/widget/chart/radial/radial-module.js',
      'src/components/widget/chart/radial/radial-service.js',
      'src/components/widget/chart/radial/radial-directive.js',
      'src/components/widget/chart/radial/radial-controller.js',

      'src/components/widget/chart/radial/radial-units/radial-units-component.js',
      'src/components/widget/chart/radial/radial-units/radial-units-controller.js',
      'src/components/widget/chart/radial/radial-units/radial-units-module.js',

      'src/components/widget/chart/chart-unit-performance-px/chart-unit-performance-px-module.js',
      'src/components/widget/chart/chart-unit-performance-px/chart-unit-performance-px-configuration.js',
      'src/components/widget/chart/chart-unit-performance-px/chart-unit-performance-px-controller.js',
      'src/components/widget/chart/chart-unit-performance-px/chart-unit-performance-px-service.js',
      'src/components/widget/chart/chart-unit-performance-px/chart-unit-performance-px-directive.js',

      'src/components/widget/chart/chart-unit-performance-nsci/chart-unit-performance-nsci-module.js',
      'src/components/widget/chart/chart-unit-performance-nsci/chart-unit-performance-nsci-service.js',
      'src/components/widget/chart/chart-unit-performance-nsci/chart-unit-performance-nsci-directive.js',

      'src/components/widget/chart/chart-unit-performance-nsat/chart-unit-performance-nsat-module.js',
      'src/components/widget/chart/chart-unit-performance-nsat/chart-unit-performance-nsat-service.js',
      'src/components/widget/chart/chart-unit-performance-nsat/chart-unit-performance-nsat-directive.js',

      'src/components/widget/chart/chart-unit-performance-nsat-engagement/chart-unit-performance-nsat-engagement-module.js',
      'src/components/widget/chart/chart-unit-performance-nsat-engagement/chart-unit-performance-nsat-engagement-service.js',
      'src/components/widget/chart/chart-unit-performance-nsat-engagement/chart-unit-performance-nsat-engagement-directive.js',

      'src/components/widget-create/widget-create-module.js',
      'src/components/widget-create/wizards/wizard-container/wizard-container-module.js',
      'src/components/widget-create/wizards/wizard-container/wizard-container-service.js',

      'src/components/widget-create/widget-save-service.js',

      'src/components/widget-create/screens/screens-module.js',
      'src/components/widget-create/screens/screen-type/screen-type.js',
      'src/components/widget-create/screens/screen-type/widget-type-service.js',
      'src/components/widget-create/screens/screen-name/screen-name.js',
      'src/components/widget-create/screens/screen-survey-items/screen-survey-items.js',
      'src/components/widget-create/screens/screen-survey-items-single/screen-survey-items-single.js',
      'src/components/widget-create/screens/date-calendar/**/*!(.test).js',
      'src/components/widget-create/screens/screen-filters/screen-filters.js',
      'src/components/widget-create/screens/screen-breakouts/screen-breakouts.js',
      'src/components/widget-create/screens/screen-metrics/screen-metrics.js',
      'src/components/widget-create/screens/screen-metrics-scorecard-title/**/*!(.test).js',

      'src/components/widget-create/screens/screen-adjustments/screen-adjustments.js',
      'src/components/widget-create/screens/screen-adjustments-last/screen-adjustments-last.js',
      'src/components/widget-create/screens/screen-visualizations/screen-visualizations.js',
      'src/components/widget-create/screens/screen-visualizations-xaxis/screen-visualizations-xaxis.js',

      'src/components/widget-create/screens/date-time-frame/**/*!(.test).js',

      'src/components/widget-create/screens/metric/**/*!(.test).js',

      'src/components/widget-create/screens/survey-item-group/**/*!(.test).js',

      'src/components/widget-create/wizards/wizards-module.js',

      'src/components/widget-create/wizards/greatest-increases-decreases/**/*!(.test).js',

      'src/components/widget-create/wizards/wizard-survey-item-trend/wizard-survey-item-trend-module.js',
      'src/components/widget-create/wizards/wizard-survey-item-trend/wizard-survey-item-trend-directive.js',
      'src/components/widget-create/wizards/wizard-survey-item-trend/wizard-survey-item-trend-service.js',

      'src/components/widget-create/wizards/wizard-survey-item-comparison/wizard-survey-item-comparison-module.js',
      'src/components/widget-create/wizards/wizard-survey-item-comparison/wizard-survey-item-comparison-directive.js',
      'src/components/widget-create/wizards/wizard-survey-item-comparison/wizard-survey-item-comparison-service.js',

      'src/components/widget-create/wizards/wizard-scorecard-title/wizard-scorecard-title-module.js',
      'src/components/widget-create/wizards/wizard-scorecard-title/wizard-scorecard-title-directive.js',
      'src/components/widget-create/wizards/wizard-scorecard-title/wizard-scorecard-title-service.js',

      'src/components/widget-create/wizards/wizard-breakout-comparison/wizard-breakout-comparison-module.js',
      'src/components/widget-create/wizards/wizard-breakout-comparison/wizard-breakout-comparison-directive.js',
      'src/components/widget-create/wizards/wizard-breakout-comparison/wizard-breakout-comparison-service.js',

      'src/components/widget-create/wizards/wizard-summary-data-table/wizard-summary-data-table-module.js',
      'src/components/widget-create/wizards/wizard-summary-data-table/wizard-summary-data-table-directive.js',
      'src/components/widget-create/wizards/wizard-summary-data-table/wizard-summary-data-table-service.js',

      'src/components/widget-create/wizards/wizard-footer/**/*!(.test).js',

      'src/components/widget-create/wizards/wizard-cancel-confirm/wizard-cancel-confirm.js',

      'src/components/widget-create/fields/fields-module.js',
      'src/components/widget-create/fields/field-widget-name/field-widget-name-module.js',
      'src/components/widget-create/fields/field-widget-name/field-widget-name-directive.js',
      'src/components/widget-create/fields/field-widget-name/field-widget-name-service.js',

      'src/components/widget-create/fields/field-service-site/field-service-site-module.js',
      'src/components/widget-create/fields/field-service-site/field-service-site-directive.js',

      'src/components/widget-create/fields/field-survey-item/field-survey-item-module.js',
      'src/components/widget-create/fields/field-survey-item/field-survey-item-directive.js',
      'src/components/widget-create/fields/field-survey-item/field-survey-item-controller.js',

      'src/components/widget-create/fields/metric/**/*!(.test).js',

      'src/components/widget-create/fields/time-frame/**/*!(.test).js',

      'src/components/widget-create/fields/survey-item-group/**/*!(.test).js',

      'src/components/widget-create/fields/field-date-type/field-date-type-module.js',
      'src/components/widget-create/fields/field-date-type/field-date-type-directive.js',
      'src/components/widget-create/fields/field-date-type/field-date-type-service.js',

      'src/components/widget-create/fields/time-frame-with-custom/**/*!(.test).js',

      'src/components/widget-create/fields/field-filter/field-filter-module.js',
      'src/components/widget-create/fields/field-filter/field-filter-directive.js',
      'src/components/widget-create/fields/field-filter/field-filter-service.js',

      'src/components/widget-create/fields/field-breakout/field-breakout-module.js',
      'src/components/widget-create/fields/field-breakout/field-breakout-directive.js',
      'src/components/widget-create/fields/field-breakout/field-breakout-service.js',

      'src/components/widget-create/fields/field-metric/field-metric-module.js',
      'src/components/widget-create/fields/field-metric/field-metric-directive.js',
      'src/components/widget-create/fields/field-metric/field-metric-controller.js',

      'src/components/widget-create/fields/field-peer-group/**/*!(.test).js',

      'src/components/widget-create/fields/field-benchmark/field-benchmark-module.js',
      'src/components/widget-create/fields/field-benchmark/field-benchmark-controller.js',
      'src/components/widget-create/fields/field-benchmark/field-benchmark-directive.js',
      'src/components/widget-create/fields/field-benchmark/field-benchmark-service.js',

      'src/components/widget-create/fields/field-cms-view/field-cms-view-module.js',
      'src/components/widget-create/fields/field-cms-view/field-cms-view-directive.js',
      'src/components/widget-create/fields/field-cms-view/field-cms-view-service.js',

      'src/components/widget-create/fields/field-adjustment/field-adjustment-module.js',
      'src/components/widget-create/fields/field-adjustment/field-adjustment-directive.js',
      'src/components/widget-create/fields/field-adjustment/field-adjustment-service.js',

      'src/components/widget-create/fields/field-chart-type/field-chart-type-module.js',
      'src/components/widget-create/fields/field-chart-type/field-chart-type-directive.js',
      'src/components/widget-create/fields/field-chart-type/field-chart-type-service.js',

      'src/components/widget-create/fields/field-yaxis/field-yaxis-module.js',
      'src/components/widget-create/fields/field-yaxis/field-yaxis-directive.js',
      'src/components/widget-create/fields/field-yaxis/field-yaxis-service.js',

      'src/components/widget-create/fields/field-xaxis/field-xaxis-module.js',
      'src/components/widget-create/fields/field-xaxis/field-xaxis-directive.js',
      'src/components/widget-create/fields/field-xaxis/field-xaxis-service.js',

      'src/components/widget-create/fields/field-date-mask/field-date-mask-module.js',
      'src/components/widget-create/fields/field-date-mask/field-date-mask-controller.js',
      'src/components/widget-create/fields/field-date-mask/field-date-mask-directive.js',

      'src/components/widget-create/properties/*!(.test).js',

      'src/components/global-messages/global-messages-module.js',
      'src/components/global-messages/global-messages-factory.js',
      'src/components/global-messages/global-messages-controller.js',

      'src/components/date-input/date-input.js',
      'src/components/date-picker/date-picker.js',
      'src/components/calendar/calendar.js',

      'src/components/widget/widget-scent-magnet/field-benchmark-metric-type/field-benchmark-metric-type-module.js',
      'src/components/widget/widget-scent-magnet/field-benchmark-metric-type/field-benchmark-metric-type-directive.js',
      'src/components/widget/widget-scent-magnet/field-benchmark-metric-type/field-benchmark-metric-type-service.js',

      'src/components/widget/widget-scent-magnet/field-benchmark-peergroup/**/*!(.test).js',

      'src/components/widget/widget-scent-magnet/field-section-widget/**/*!(.test).js',

      'src/components/widget/widget-scent-magnet/field-unit-type-unit/field-unit-type-unit-module.js',
      'src/components/widget/widget-scent-magnet/field-unit-type-unit/field-unit-type-unit-directive.js',
      'src/components/widget/widget-scent-magnet/field-unit-type-unit/field-unit-type-unit-service.js',

      'src/components/widget/widget-scent-magnet/field-unit/field-unit-module.js',
      'src/components/widget/widget-scent-magnet/field-unit/field-unit-directive.js',
      'src/components/widget/widget-scent-magnet/field-unit/field-unit-service.js',

      'src/components/widget/widget-scent-magnet/field-unit-search/field-unit-search-module.js',
      'src/components/widget/widget-scent-magnet/field-unit-search/field-unit-search-directive.js',
      'src/components/widget/widget-scent-magnet/field-unit-search/field-unit-search-service.js',

      'src/components/widget/widget-scent-magnet/field-category-survey-item/field-category-survey-item-module.js',
      'src/components/widget/widget-scent-magnet/field-category-survey-item/field-category-survey-item-directive.js',
      'src/components/widget/widget-scent-magnet/field-category-survey-item/field-category-survey-item-service.js',

      'src/components/widget/widget-scent-magnet/field-date-type-radio/field-date-type-radio.module.js',
      'src/components/widget/widget-scent-magnet/field-date-type-radio/field-date-type-radio.controller.js',
      'src/components/widget/widget-scent-magnet/field-date-type-radio/field-date-type-radio.component.js',

      'src/components/widget/widget-scent-magnet/field-ancc-category/field-ancc-category-module.js',
      'src/components/widget/widget-scent-magnet/field-ancc-category/field-ancc-category-directive.js',
      'src/components/widget/widget-scent-magnet/field-ancc-category/field-ancc-category-service.js',

      'src/components/widget/widget-scent-magnet/field-measure/field-measure-module.js',
      'src/components/widget/widget-scent-magnet/field-measure/field-measure-directive.js',
      'src/components/widget/widget-scent-magnet/field-measure/field-measure-service.js',

      'src/components/widget/widget-scent-magnet/field-service-selection/field-service-selection-module.js',
      'src/components/widget/widget-scent-magnet/field-service-selection/field-service-selection-controller.js',
      'src/components/widget/widget-scent-magnet/field-service-selection/field-service-selection-directive.js',
      'src/components/widget/widget-scent-magnet/field-service-selection/field-service-selection-service.js',

      'src/components/widget/widget-scent-magnet/patient-experience-unit-performance-scent/patient-experience-unit-performance-scent-module.js',
      'src/components/widget/widget-scent-magnet/patient-experience-unit-performance-scent/patient-experience-unit-performance-scent-controller.js',
      'src/components/widget/widget-scent-magnet/patient-experience-unit-performance-scent/patient-experience-unit-performance-scent-directive.js',
      'src/components/widget/widget-scent-magnet/patient-experience-unit-performance-scent/patient-experience-unit-performance-scent-service.js',

      'src/components/widget/widget-scent-magnet/patient-experience-radial-scent/patient-experience-radial-scent-module.js',
      'src/components/widget/widget-scent-magnet/patient-experience-radial-scent/patient-experience-radial-scent-controller.js',
      'src/components/widget/widget-scent-magnet/patient-experience-radial-scent/patient-experience-radial-scent-directive.js',
      'src/components/widget/widget-scent-magnet/patient-experience-radial-scent/patient-experience-radial-scent-service.js',

      'src/components/widget/widget-scent-magnet/field-radio/field-radio.component.js',
      'src/components/widget/widget-scent-magnet/field-radio/field-radio.controller.js',
      'src/components/widget/widget-scent-magnet/field-radio/field-radio.module.js',

      'src/components/widget/widget-scent-magnet/nurse-satisfaction-unit-performance-scent/nurse-satisfaction-unit-performance-scent-module.js',
      'src/components/widget/widget-scent-magnet/nurse-satisfaction-unit-performance-scent/nurse-satisfaction-unit-performance-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nurse-satisfaction-unit-performance-scent/nurse-satisfaction-unit-performance-scent-service.js',

      'src/components/widget/widget-scent-magnet/nurse-satisfaction-radial-scent/nurse-satisfaction-radial-scent-module.js',
      'src/components/widget/widget-scent-magnet/nurse-satisfaction-radial-scent/nurse-satisfaction-radial-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nurse-satisfaction-radial-scent/nurse-satisfaction-radial-scent-service.js',

      'src/components/widget/widget-scent-magnet/nsci-unit-performance-scent/nsci-unit-performance-scent-module.js',
      'src/components/widget/widget-scent-magnet/nsci-unit-performance-scent/nsci-unit-performance-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nsci-unit-performance-scent/nsci-unit-performance-scent-service.js',

      'src/components/widget/widget-scent-magnet/nsci-radial-scent/nsci-radial-scent-module.js',
      'src/components/widget/widget-scent-magnet/nsci-radial-scent/nsci-radial-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nsci-radial-scent/nsci-radial-scent-service.js',

      'src/components/widget/widget-scent-magnet/nsat-engagement-radial-scent/nsat-engagement-radial-scent-module.js',
      'src/components/widget/widget-scent-magnet/nsat-engagement-radial-scent/nsat-engagement-radial-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nsat-engagement-radial-scent/nsat-engagement-radial-scent-service.js',

      'src/components/widget/widget-scent-magnet/nsat-engagement-unit-performance-scent/nsat-engagement-unit-performance-scent-module.js',
      'src/components/widget/widget-scent-magnet/nsat-engagement-unit-performance-scent/nsat-engagement-unit-performance-scent-directive.js',
      'src/components/widget/widget-scent-magnet/nsat-engagement-unit-performance-scent/nsat-engagement-unit-performance-scent-service.js',

      'src/components/widget/widget-scent-magnet/magnet-fields-module.js',

      'src/components/widget/widget-scent-magnet/magnet-widget-scent-footer/magnet-widget-scent-footer-module.js',
      'src/components/widget/widget-scent-magnet/magnet-widget-scent-footer/magnet-widget-scent-footer-directive.js',
      'src/components/widget/widget-scent-magnet/magnet-widget-scent-footer/magnet-widget-scent-footer-service.js',
      'src/components/widget/widget-scent-magnet/magnet-widget-scent-footer/magnet-widget-scent-footer-controller.js',

      'src/components/widget/widget-scent-magnet/widget-scent-magnet-module.js',
      'src/components/widget/widget-scent-magnet/widget-scent-magnet-directive.js',
      'src/components/widget/widget-scent-magnet/widget-scent-magnet-service.js',

      'src/components/breakout-type/breakout-type.module.js',
      'src/components/breakout-type/breakout-type.controller.js',
      'src/components/breakout-type/breakout-type.component.js',
      'src/components/breakout-type/breakout.service.js',

      'src/components/multi-service-window/multi-service-window.component.js',
      'src/components/multi-service-window/multi-service-window.controller.js',
      'src/components/multi-service-window/multi-service-window.service.js',
      'src/components/multi-service-window/multi-service-window.module.js',

      'src/components/export/**/*!(.test).js',

      'src/components/license-agreement/**/*!(.test).js',

      'src/components/footer/**/*!(.test).js',

      // All Templates
      'src/components/**/*.html',

      'src/**/*.test.js'
    ],

    // list of files to exclude
    exclude: [],

    // preprocess matching files before serving them to the browser
    // available preprocessors: https://npmjs.org/browse/keyword/karma-preprocessor
    preprocessors: {
      'src/components/**/*.html': ['ng-html2js']
    },

    ngHtml2JsPreprocessor: {
      moduleName: 'templatesModule',
      cacheIdFromPath: function (filepath) {
        return filepath.replace('src/', '')
      }
    },

    // test results reporter to use
    // possible values: 'dots', 'progress'
    // available reporters: https://npmjs.org/browse/keyword/karma-reporter
    reporters: ['spec', 'junit'],

    specReporter: {
      suppressSkipped: true
    },

    junitReporter: {
      outputDir: './testResults',
      outputFile: 'TestResults.xml',
      useBrowserName: false
    },

    // web server port
    port: 9876,

    // enable / disable colors in the output (reporters and logs)
    colors: true,

    // level of logging
    // possible values: config.LOG_DISABLE || config.LOG_ERROR || config.LOG_WARN || config.LOG_INFO || config.LOG_DEBUG
    logLevel: config.LOG_INFO,

    // enable / disable watching file and executing tests whenever any file changes
    autoWatch: true,

    // start these browsers
    // available browser launchers: https://npmjs.org/browse/keyword/karma-launcher

    browsers: ['Chrome', 'Firefox'],

    customLaunchers: {
      Headless_Chrome: {
        base: "Chrome",
        flags: ["--no-sandbox", "--disable-gpu"],
      },
    },
    
    // Continuous Integration mode
    // if true, Karma captures browsers, runs the tests and exits
    singleRun: false,

    // Concurrency level
    // how many browser should be started simultaneous
    concurrency: Infinity,

    browserNoActivityTimeout: 30000,
    captureTimeout: 60000,

    // Karma plugins loaded
    plugins: [
      'karma-jasmine',
      'karma-firefox-launcher',
      'karma-chrome-launcher',
      'karma-ie-launcher',
      'karma-safari-launcher',
      'karma-spec-reporter',
      'karma-ng-html2js-preprocessor',
      'karma-junit-reporter'
    ]
  })
}
