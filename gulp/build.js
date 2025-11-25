var gulp = require('gulp')
  , browserSync = require('browser-sync').create()
  , sass = require('gulp-sass')
  , uglify = require('gulp-uglify')
  , cssnano = require('gulp-cssnano')
  , useref = require('gulp-useref')
  , gulpif = require('gulp-if')
  , sourcemaps = require('gulp-sourcemaps')
  , stripDebug = require('gulp-strip-debug')
  , lazypipe = require('lazypipe')
  , merge = require('merge-stream')
  , rev = require('gulp-rev')
  , revReplace = require('gulp-rev-replace')
  , filter = require('gulp-filter')

gulp.task('build-serve', function() {
   browserSync.init({
    port: 3002,
    server: {
      baseDir: "./public"
    }
  });
});

gulp.task('build-sass', function() {
  return gulp.src("src/main/scss/app.scss")
    .pipe(sass())
    .pipe(gulp.dest("src/main/css"));
});

gulp.task('build-js-css', ['copy-html'], function () {
  return gulp.src('src/index.html')
    .pipe(useref())
    .pipe(gulpif('*.js', uglify()))
    .pipe(gulpif('*.js', stripDebug()))
    .pipe(gulpif('*.js', rev()))
    .pipe(gulpif('*.css', cssnano({zindex: false})))
    .pipe(gulpif('*.css', rev()))
    .pipe(revReplace())
    .pipe(revReplace({manifest: gulp.src("./public/components/rev-manifest.json")}))
    .pipe(gulp.dest('public'));
});

gulp.task('copy-assets', function () {
  return merge(
    gulp.src([
      'src/img/**/*',
      'src/favicon.ico',
    ], { base: './src' })
    .pipe(gulp.dest('public/')),

    gulp.src([
      'src/main/fonts/**/*',
    ], { base: './src/main' })
    .pipe(gulp.dest('public/')),

    gulp.src([
      'src/main/config.js',
    ], {base: './src'})
    .pipe(gulp.dest('public/'))
  )
});

gulp.task('copy-html', function () {
  return gulp.src([
      'src/components/**/*.html',
    ])
    .pipe(rev())
    .pipe(gulp.dest('public/components'))
    .pipe(rev.manifest())
    .pipe(gulp.dest('public/components'));
});

gulp.task('build', [
  'build-js-css',
  'copy-assets',
  'copy-html'
]);
