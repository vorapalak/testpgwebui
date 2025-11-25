// http://www.browsersync.io/docs/gulp/

var gulp = require('gulp')
var browserSync = require('browser-sync').create()
var sass = require('gulp-sass')
var wiredep = require('wiredep').stream

gulp.task('dev-serve', function () {
  browserSync.init({
    port: 3000,
    server: {
      baseDir: './src'
    },
    rewriteRules: [
      {
        match: /main\/config/g,
        replace: 'main/config.local'
      }
    ]
  })
})

gulp.task('sass', function () {
  return gulp.src('src/main/scss/app.scss')
    .pipe(sass())
    .pipe(gulp.dest('src/main/css'))
    .pipe(browserSync.stream())
})

gulp.task('bower', function () {
  gulp.src('./src/index.html')
    .pipe(wiredep({}))
    .pipe(gulp.dest('./src'))
})
