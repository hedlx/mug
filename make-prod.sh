#!/usr/bin/env bash
set -e

rm -rf prod/
mkdir -p prod/js

cp -r resources/public/worklet prod
cp -r resources/public/assets prod

pnpm prod
rm prod/js/manifest.edn

hashed() {
    sha=`sha256sum prod/js/$1.$2 | cut -c -20`
    mv prod/js/$1.$2 prod/js/$1.${sha}.$2
    echo $1.${sha}.$2
}

app=`hashed app js`
monaco=`hashed monaco js`
monaco_css=`hashed monaco css`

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
