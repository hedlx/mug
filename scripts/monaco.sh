#!/usr/bin/env bash
set -e

outdir=$1

esbuild \
    monaco=src/js/main.js \
    editor.worker=monaco-editor/editor/editor.worker.js \
    --bundle \
    --minify \
    --loader:.ttf=file \
    --outdir="$outdir"
