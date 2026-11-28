# ha-yahoofinance-board-card

TypeScript + Rollup → `dist/card.js` | Vitest | Biome + Prettier | HACS plugin

## Commands

```bash
mise install           # provision node 24 (mise.toml)
mise run setup         # npm install + enable git hooks, once per clone

mise run build         # bundle src/ → dist/card.js
mise run build-prod    # minified build (VERSION env var stamps the bundle)
mise run dev           # rollup watch mode
mise run demo          # regenerate docs/demo.gif (builds first; needs ffmpeg + playwright chromium)

# read-only checks
mise run test          # run tests
mise run coverage      # run tests with the 100% coverage gate
mise run typecheck     # tsc --noEmit
mise run lint          # typecheck + biome check + prettier check (the CI gate)
mise run check         # everything CI runs: lint + coverage

# these rewrite files
mise run fix           # biome lint + format (src/ and test/)
mise run format-md     # prettier for markdown files
```

Each mise task wraps the matching `npm run` script; `mise tasks ls` lists them. CI and releases call
mise only: the build-and-test workflow runs `mise run ci` (build, lint, coverage), the release
workflow runs `release-validate-tag`, `release`, `release-sign` and `release-provenance`.
Dependencies install through `.github/actions/socket-firewall`.

Git hooks (`.githooks/`, enabled by `mise run setup`): `pre-commit` refuses commits on `main` and
runs `lint` when `src`, `test`, `*.md` or `package.json` is staged; `pre-push` runs `check`. Neither
fixes anything, so after a failed commit run `mise run fix` and `mise run format-md`, then re-stage.

<important if="you need to record or regenerate docs/demo.gif">
Run `mise run demo` (builds first, then runs `scripts/demo/record-demo.mjs`). Needs ffmpeg on PATH
and `npx playwright install chromium` once. The harness uses fake sensor data only, so no network
access is needed.
</important>
