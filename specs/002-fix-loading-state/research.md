# Research

## How to derive the loading state

- **Decision**: a plain counter inside `useMarketplace`; `isLoading.value = running > 0`.
- **Rationale**: smallest change; `isLoading` stays a `Ref<boolean>` as declared.
- **Rejected**: a `computed` over a reactive counter, which would make `isLoading` read-only at runtime and so change the interface.

## How to test

- **Decision**: `node --test` importing `dist/vue.mjs`, with a `test` script that builds first.
- **Rationale**: no new dependency, and it tests what is published.
- **Rejected**: Vitest, a new dependency for one test file.
- **Not included**: running the tests in the release workflow. It only checks types and builds today; changing that is a separate change.
