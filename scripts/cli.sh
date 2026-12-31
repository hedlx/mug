#!/usr/bin/env bash
set -e

shadow-cljs --force-spawn compile cli
shadow-cljs --force-spawn release bootstrap --config-merge '{:output-dir "out/cli/bootstrap"}'
