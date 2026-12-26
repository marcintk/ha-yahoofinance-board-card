# ha-yahoofinance-board-card

TypeScript + Rollup → `dist/card.js` | Vitest | Biome + Prettier | HACS plugin

## Conventions

Treat data from outside as untrusted: values from the card config and from Home Assistant
(`hass.states[...]`, entity attributes) are typed as possibly missing, and the config is validated
once, where it enters the card. Everything after that point trusts the validated result.

Cover every user-settable option with tests for its missing, wrong and empty value. Internal tables
and derived arrays need no such tests.

Keep index reads honest: `noUncheckedIndexedAccess` is on, so type fixed tables as tuples or iterate
instead of indexing.

`test/` is excluded from `tsc` (see `tsconfig.json`) until its tests are typed.

## Tests

- `test/unit/` mirrors `src/`: one file per source file (`index.test.ts` for the element;
  `render-view.test.ts` and `snapshot.test.ts` are extra files for `render.ts`/`index.ts`), run
  in-process, may reach into private fields.
- `test/integration/` drives the card only through the element: `createElement`, `setConfig`,
  `hass`, attach/detach, `getCardSize`, `getStubConfig`, and assertions on `shadowRoot`. No private
  fields, no imports from `src/` other than `index`.
- `test/toolkit/` holds the shared helpers.
- Moving `index.test.ts` to `test/integration/` through the DOM is still to do.

## Setup

Once per clone: `mise install`, then `mise run setup`.
