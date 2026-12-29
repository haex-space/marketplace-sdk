# Tasks: Loading State With Concurrent Requests

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md)

## Phase 1: Setup

- [X] T001 Add the script `"test": "pnpm build && node --test"` to `package.json`

## Phase 3: User Story 1 - Loading indicator covers all running requests (P1)

**Independent test**: `pnpm test`

- [X] T002 [US1] Write `test/loading-state.test.mjs` for the four acceptance scenarios and the two edge cases, using `useMarketplace` from `dist/vue.mjs` with an injected `fetch`; run it and see the concurrent cases fail
- [X] T003 [US1] Extend `withLoading` in `src/vue.ts`: count running requests per instance and set `isLoading` to `running > 0`; callers stay unchanged

## Final Phase: Verification

- [X] T004 Run `pnpm typecheck` and `pnpm test` as in [quickstart.md](quickstart.md)

## Dependencies

T001, T002, T003, T004 in this order. MVP: User Story 1, which is the whole fix.
