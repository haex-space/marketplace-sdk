# Implementation Plan: Loading State With Concurrent Requests

**Branch**: `fix/vue-loading-state` | **Date**: 2026-12-29 | **Spec**: [spec.md](spec.md)

## Summary

`withLoading` in `src/vue.ts` sets `isLoading` to false whenever one request settles. Count the running requests per composable instance and set `isLoading` from that count.

## Technical Context

**Language/Version**: TypeScript 5, Node 22 or later for tests
**Primary Dependencies**: Vue 3 (peer); no new dependency
**Storage**: N/A
**Testing**: Node's built-in test runner against the built package (the repo has no tests yet)
**Target Platform**: browsers and Node (published npm library)
**Project Type**: library
**Constraints**: public interface unchanged

## Reuse

**Reused as it is**: nothing further.

**Extended**: `withLoading` (`src/vue.ts:69`) gains a count of running requests. Its callers `fetchExtensions`, `fetchExtension`, `fetchCategories`, `getDownloadUrl` and `fetchVersions` stay as they are.

**New**: `test/loading-state.test.mjs`, the tests for the four acceptance scenarios. No test or test helper exists that could be extended.

## Constitution Check

- Test with the behaviour change, against observable behaviour: the tests use only the public composable and an injected `fetch`. PASS
- Minimal change, no new dependency (ponytail): one counter, built-in test runner. PASS
- Reuse before new code (graphify-first): extends `withLoading`. PASS
- Conventional Commits, pull request, no squash: `fix(vue): ...` on this branch. PASS

Re-checked after design: unchanged.

## Project Structure

```text
src/vue.ts                     # changed
test/loading-state.test.mjs    # new
package.json                   # adds the "test" script
```

`data-model.md` and `contracts/` are omitted: no data model and no interface change.
