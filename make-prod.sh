#!/usr/bin/env bash
set -e

rm -rf prod/
mkdir -p prod/js

cp -r resources/public/assets prod

pnpm prod
rm prod/js/manifest.edn prod/js/generator/manifest.edn prod/js/spectrogram/manifest.edn prod/js/resampler/manifest.edn

hashed() {
    sha=`sha256sum prod/$1/$2.$3 | cut -c -20`
    mv prod/$1/$2.$3 prod/$1/$2.${sha}.$3
    echo $2.${sha}.$3
}

speaker=`hashed js/speaker speaker js`
grep -q js/speaker/speaker.js prod/js/app.js
sed -i "s|js/speaker/speaker.js|js/speaker/${speaker}|" prod/js/app.js

generator=`hashed js/generator generator js`
grep -q js/generator/generator.js prod/js/app.js
sed -i "s|js/generator/generator.js|js/generator/${generator}|" prod/js/app.js

spectrogram=`hashed js/spectrogram spectrogram js`
grep -q js/spectrogram/spectrogram.js prod/js/app.js
sed -i "s|js/spectrogram/spectrogram.js|js/spectrogram/${spectrogram}|" prod/js/app.js

resampler=`hashed js/resampler resampler js`
grep -q js/resampler/resampler.js prod/js/app.js
sed -i "s|js/resampler/resampler.js|js/resampler/${resampler}|" prod/js/app.js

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
