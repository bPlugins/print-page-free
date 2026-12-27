var gulp = require("gulp");
const zip = require("gulp-zip").default;

function bundle() {
  return gulp
    .src([
      "**/*",
      "!node_modules/**",
      "!src/**",
      "!bin/**",
      "!zip/**",
      "!bundled/**",
      "!.git/**",
      "!gulpfile.js",
      "!package.json",
      "!package-lock.json",
      "!webpack.config.js",
      "!babel.config.js",
      "!.gitignore",
      "!.eslintrc.js",
      "!README.md",
      "!readme.md",
      "!todo.txt"
    ], { encoding: false }) // gulp 5 reads files as text by default, which corrupts images and .mo files
    .pipe(gulp.dest("bundled/print-page"));
}

exports.bundle = bundle;

exports.zip = () => {
  return (
    gulp
      .src(["bundled/**"], { encoding: false })
      .pipe(zip("print-page.zip"))
      .pipe(gulp.dest("zip"))
  );
};
