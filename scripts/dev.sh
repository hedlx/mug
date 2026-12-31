#!/usr/bin/env bash
set -e

builds=(
    app
    generator
    spectrogram
    resampler
    speaker
    bootstrap
)

scripts/monaco.sh resources/public/js
shadow-cljs watch "${builds[@]}"
