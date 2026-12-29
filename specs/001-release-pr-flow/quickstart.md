# Quickstart: validate the release flow

**Prerequisite**: the one-time setup in [plan.md](plan.md#one-time-setup).

## Before the merge

1. `actionlint .github/workflows/release.yml` reports nothing.
2. `pnpm install --frozen-lockfile && pnpm typecheck && pnpm build` succeeds in a clean checkout.
3. `git grep -nE 'release:(patch|minor|major)|release\.js' -- package.json scripts` finds nothing.

## First release

1. Land a `fix` or `feat` commit on `main`. Expected: one release pull request with the version from the table in the plan, `package.json` and `CHANGELOG.md` changed, nothing published.
2. Land another one. Expected: the same pull request is updated.
3. Merge the pull request. Expected: tag `v<version>`, a GitHub release and a green `publish` job.
4. `npm view @haex-space/marketplace-sdk version` prints the new version.

## Repeat a failed publish

`gh workflow run release.yml -f tag=v<version>`. Expected: only `publish` runs. For a version already in the registry it fails and changes nothing.
