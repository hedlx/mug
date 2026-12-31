#!/usr/bin/env bash
set -e

builds=(
    generator
    spectrogram
    resampler
    speaker
    bootstrap
)

release() {
    local build=$1
    local outdir=$2
    shadow-cljs release "$build" --config-merge "{:output-dir \"$outdir\"}"
}

scripts/monaco.sh prod/js

release app prod/js
for build in "${builds[@]}"; do
    release "$build" "prod/js/$build"
done
