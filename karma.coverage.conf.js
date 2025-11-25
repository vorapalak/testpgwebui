var karma = require('./karma.conf.js')

module.exports = function (config) {
  karma(config)

  config.preprocessors['src/components/**/!(*test).js'] = ['coverage']
  config.preprocessors['src/main/app.js'] = ['coverage']

  config.reporters.push('coverage')

  config.coverageReporter = {
    dir: 'coverage/',
    reporters: [
      {type: 'html', subdir: 'html-report'}
    ]
  }

  config.browsers = ['Chrome']

  config.singleRun = true

  config.plugins.push('karma-coverage')
}
