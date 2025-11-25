'use strict'
var gulp = require('gulp')
var git = require('gulp-git')
var eslint = require('gulp-eslint')
var options = require('./options')

gulp.task('lint', function (done) {
  git.exec({
    args: 'diff --name-status "' + options.baseCommit + '"'
  }, function (err, stdout) {
    if (err) throw err

    var modifiedFiles = stdout.split(/\n/g)
    .filter(function (line) {
      return /^(M|A).*\.js$/.test(line)
    })
    .map(function (line) {
      return line.split(/^\w\s+/)[1]
    })

    git.exec({args: 'status --porcelain'}, function (err, stdout) {
      if (err) throw err

      var untrackedFiles = stdout.split(/\n/g)
      .filter(function (line) {
        return /^\?\?.*\.js$/.test(line)
      })
      .map(function (line) {
        return line.split(/^\?\?\s+/)[1]
      })

      var filesToLint = modifiedFiles.concat(untrackedFiles)

      gulp.src(filesToLint)
        .pipe(eslint())
        .pipe(eslint.format('stylish'))
        .pipe(eslint.failAfterError())
        .on('error', function (err) {
          gulp.fail = true
        })

      done()
    })
  })
})
