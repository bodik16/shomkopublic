var gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
var replace = require('gulp-replace');
var autoprefixer = require('gulp-autoprefixer');
var rename = require('gulp-rename');
var babel = require('gulp-babel');
var uglify = require('gulp-uglify');
var rigger = require('gulp-rigger');
var sourcemaps = require('gulp-sourcemaps');
var groupMedia = require('gulp-group-css-media-queries');
const cleanCSS = require('gulp-clean-css');
var del = require('del');

gulp.task('clean', function () {
  return del('theme/assets/gulp-*.*');
});

gulp.task('styles', function () {
    return gulp.src('./src/scss/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(groupMedia())
        .pipe(cleanCSS())
        .pipe(autoprefixer())
        .pipe(rename({
            prefix: 'gulp-',
            extname: '.css.liquid'
        }))
        .pipe(replace('"{{', '{{'))
        .pipe(replace('}}"', '}}'))
        .pipe(gulp.dest('theme/assets/'));
});

gulp.task('scripts', function () {
  return gulp.src('./src/js/*.js')
    // .pipe(sourcemaps.init())
    .pipe(rigger())
    .pipe(babel({
      presets: ['@babel/env']
    }))
    .pipe(uglify())
    .pipe(rename({
      prefix: 'gulp-',
      extname: '.js'
    }))
    // .pipe(sourcemaps.write())
    .pipe(gulp.dest('theme/assets/'))
});

gulp.task('watching', function () {
  gulp.watch(['./src/scss/**/*.scss'], gulp.series('styles'));
  gulp.watch(['./src/js/**/*.js'], gulp.series('scripts'));
});

gulp.task('default', gulp.series('clean', gulp.parallel('styles', 'scripts')));