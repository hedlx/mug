#!/usr/bin/env bash
set -e

rm -rf prod/
mkdir -p prod/js

cp -r resources/public/assets prod

pnpm prod
rm prod/js/manifest.edn prod/js/worker/manifest.edn prod/js/playback/manifest.edn

hashed() {
    sha=`sha256sum prod/$1/$2.$3 | cut -c -20`
    mv prod/$1/$2.$3 prod/$1/$2.${sha}.$3
    echo $2.${sha}.$3
}

worklet=`hashed js/worklet worklet js`
grep -q js/worklet/worklet.js prod/js/app.js
sed -i "s|js/worklet/worklet.js|js/worklet/${worklet}|" prod/js/app.js

worker=`hashed js/worker worker js`
grep -q js/worker/worker.js prod/js/app.js
sed -i "s|js/worker/worker.js|js/worker/${worker}|" prod/js/app.js

playback=`hashed js/playback playback js`
grep -q js/playback/playback.js prod/js/app.js
sed -i "s|js/playback/playback.js|js/playback/${playback}|" prod/js/app.js

app=`hashed js app js`
monaco=`hashed js monaco js`
monaco_css=`hashed js monaco css`

cat <<EOF > prod/index.html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta http-equiv="Pragma" content="no-cache" />
        <meta http-equiv="Expires" content="0" />
        <link rel="stylesheet" href="https://unpkg.com/tachyons@4.12.0/css/tachyons.min.css"/>
        <link rel="stylesheet" href="js/${monaco_css}"/>
        <link rel="icon" href="https://clojurescript.org/images/cljs-logo-icon-32.png">
        <title>μG</title>
    </head>
    <body class="bg-near-black">
        <div id="app"/>
        <script src="js/${monaco}" type="text/javascript"></script>
        <script src="js/${app}" type="text/javascript"></script>
    </body>
</html>
EOF
