# Implementation Plan: Release through a pull request

**Branch**: `feat/release-pr-flow` | **Date**: 2026-12-27 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-release-pr-flow/spec.md`

## Summary

One GitHub Actions workflow replaces `scripts/release.js`. On every push to `main`, release-please keeps a release pull request current. Merging it makes the next run create the tag and the GitHub release, and a second job in the same run publishes that tag to npm through trusted publishing.

## Technical Context

**Language/Version**: GitHub Actions YAML; Node.js 24 in the publish job (bundles npm 11, trusted publishing needs 11.5.1 or later)

**Primary Dependencies**: `googleapis/release-please-action` v5.0.4, `actions/checkout` v7.0.1, `actions/setup-node` v7.2.0, `pnpm/action-setup` v6.1.1, each pinned to a commit SHA

**Storage**: N/A

**Testing**: `actionlint` for the workflow, a release-please dry run for the version, [quickstart.md](quickstart.md) for the first real release

**Target Platform**: GitHub-hosted Ubuntu runners (trusted publishing requires hosted runners)

**Project Type**: TypeScript library

**Performance Goals**: N/A

**Constraints**: no stored npm token; no direct push to `main`

**Scale/Scope**: one package, one workflow, two configuration files

## Constitution Check

| Principle | Result |
| --------- | ------ |
| Pull request for every change to `main` | Pass: the version bump arrives through the release pull request |
| Conventional Commits | Pass: release-please writes `chore(main): release <version>` |
| No squash merges | Pass: release-please works with rebase and merge commits |
| No secrets in git | Pass: no credential is stored; the job uses short-lived tokens |
| No machine-specific paths | Pass |
| Smallest correct implementation (`ponytail`) | Pass: one workflow, no own release code |
| Files over 500 lines, tests in production files | Not affected |

Checked again after the design: no violations.

## Reuse

- **Reused as it is**
  - `typecheck` and `build` scripts (`package.json`): the publish job runs both.
  - Tag format `v<version>` of the existing tags.
- **Extended**
  - None.
- **New**
  - Release workflow, `.github/workflows/release.yml`. Candidate: `scripts/release.js`. It cannot be extended, because its core is the commit and push to `main` that this feature removes. It is deleted together with its only callers, the three `release:*` scripts (`package.json:41-43`).
  - `release-please-config.json` and `.release-please-manifest.json`. No candidate: the repository has no release configuration.

## Design

**Job `release-please`** (push to `main` only). Permissions: `contents: write`, `pull-requests: write`. Uses the built-in `GITHUB_TOKEN`. Outputs `release_created` and `tag_name`.

**Job `publish`**. Runs when a release was created or the workflow was started by hand. Permissions: `contents: read`, `id-token: write`. It checks out `refs/tags/<tag>`, installs with the frozen lockfile, runs type check and build, then `npm publish --access public`.

**Manual start** (`workflow_dispatch`) takes an existing tag and runs only `publish`. This is the repeat path of FR-007.

**Configuration**

- `release-type: node`, tags without a component name.
- `bootstrap-sha` is the commit of `v0.1.6`, so older commits are ignored.
- `bump-minor-pre-major: true`: below 1.0.0 a breaking change raises the minor version. Without it, the first breaking change would publish 1.0.0.
- Version override (FR-004): a `Release-As: x.y.z` footer in a commit that lands before the release.

| Commits since 0.1.6 | Next version |
| ------------------- | ------------ |
| only `fix` | 0.1.7 |
| at least one `feat` | 0.2.0 |
| breaking change | 0.2.0 |
| only `chore`, `docs`, … | no release |

## One-time setup

1. **GitHub**: Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests".
2. **npm**: package settings → Trusted Publisher → GitHub Actions, repository `haex-space/marketplace-sdk`, workflow file `release.yml`, with direct `npm publish` allowed. New configurations allow only staged publishing by default.
3. After the first successful release: revoke the npm token used for local publishing.

## Project Structure

```text
.github/workflows/release.yml     # new
release-please-config.json        # new
.release-please-manifest.json     # new
CHANGELOG.md                      # created by the first release pull request
package.json                      # release:* scripts removed
scripts/release.js                # deleted
```

**Structure Decision**: configuration only. `data-model.md` and `contracts/` are omitted: the feature has no data and the package's public API does not change.
