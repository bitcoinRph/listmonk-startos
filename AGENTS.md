# AGENTS.md

This is a StartOS service-package repository. It builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`. The packaging guide is at <https://docs.start9.com/packaging>.

Keep `README.md` (technical reference) and `instructions.md` (end-user docs) in sync with your changes.

## Commands

```bash
npm ci && npm run check && npm test   # StartOS package and its tests
```

CI builds and signs the `.s9pk`. A local `make` needs a packaging workspace, which cloud sessions do not have.

## This repo

- **This is a fork of upstream listmonk, repurposed.** The default `master` branch holds the wrapper; the Go/Vue source was removed. The legacy `startos-package` branch is retained. The package runs the published upstream image and never builds listmonk from source.
- **Config comes only from env vars.** Every listmonk invocation uses `--config ""`, so `LISTMONK_*` env vars in `startos/main.ts` are the whole file-based config. Settings a user changes in the UI (root URL, SMTP, etc.) live in the database, not in the package.
- **Do not add an action that returns a password or token.** StartOS container-runtime currently writes action responses to package logs even when a value is marked `masked`; use the upstream first-run setup or an in-app password flow instead.
- **`store.json` must stay outside the `uploads` subpath.** The uploads directory is served over HTTP.
- **MCP credentials stay in the private `mcp` volume.** The sidecar reads them from `/startos-mcp/store.json`; never copy them into an interface URL, action response, README example, or log line.
