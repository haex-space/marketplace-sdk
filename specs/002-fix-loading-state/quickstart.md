# Validation

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
```

Expected: the type check passes and every test passes. Before the change in `src/vue.ts`, the tests for two concurrent requests fail.
