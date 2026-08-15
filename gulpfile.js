const gulp = require("gulp");
const workbox = require("workbox-build");
const terser = require('gulp-terser'); // 替换 uglify-es

gulp.task('generate-service-worker', () => {
    return workbox.injectManifest({
        swSrc: './sw-template.js',
        swDest: './sw.js',
        globDirectory: './',
        globPatterns: [
            "**/*.{html,css,js,json,woff2}"
        ],
        // 【重要】添加忽略规则，防止缓存 node_modules、配置文件和 sw.js 本身
        globIgnores: [
            "node_modules/**/*",
            "gulpfile.js",
            "package*.json",
            "sw.js",           // 不要缓存生成的 sw.js
            "sw-template.js",  // 不要缓存模板
            "map/**/*"         // 如果有 sourcemap 也建议排除
        ],
        modifyURLPrefix: {
            "": "./"
        }
    });
});

gulp.task("uglify", function () {
    return gulp.src("./sw.js")
        .pipe(terser()) // 使用 terser 进行压缩
        .pipe(gulp.dest("./"));
});

gulp.task("build", gulp.series("generate-service-worker", "uglify"));
