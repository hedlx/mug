# μG

[![Mug CI](https://github.com/hedlx/mug/actions/workflows/deploy.yml/badge.svg)](https://github.com/hedlx/mug/actions/workflows/deploy.yml)

Wannabe music synthesizer.

## Develop
```
pnpm install && pnpm dev
```

Then open http://localhost:3449

## Build
```
pnpm install && ./make-prod.sh
```

After that you can find production build in `prod`

## Nix
```
nix develop   # shell with all the tools
nix run       # build and serve production version
nix run .#live  # dev server with live reload on http://localhost:3449
```

After changing `deps.edn`, update `deps-lock.json`:
```
nix run github:jlesquembre/clj-nix#deps-lock
```
