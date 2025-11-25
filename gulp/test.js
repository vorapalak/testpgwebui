var gulp = require('gulp')
var path = require('path')
var Server = require('karma').Server

var browsers = ['Chrome', 'Firefox', 'IE']

gulp.task('coverage', function (done) {
  var config = {
    configFile: path.join(__dirname, '..', 'karma.coverage.conf.js')
  }

  new Server(config, function (status) {
    done(status || undefined)
  }).start()
})

gulp.task('test', testTask(browsers))

browsers.forEach(function (b) {
  var name = 'test-' + b.toLowerCase()
  gulp.task(name, testTask([b]))
  gulp.task(name + '-watch', [name], watchTask(name))
})

function testTask (browsers) {
  var config = {
    configFile: path.join(__dirname, '..', 'karma.conf.js'),
    browsers: browsers,
    singleRun: true
  }

  return function (done) {
    new Server(config, function (status) {
      done(status || undefined)
    }).start()
  }
}

function watchTask (testTask) {
  return function () {
    gulp.watch('src/**/*.js', [testTask])
  }
}
