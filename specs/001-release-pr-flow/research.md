# Research: Release through a pull request

## Who prepares the release

- **Decision**: release-please.
- **Rationale**: it covers the release pull request, version, changelog, tag and GitHub release, and the sibling repository `haex-space/vault-sdk` already uses it.
- **Alternatives considered**: rewriting `scripts/release.js` to open a pull request with `gh`. Rejected: it still needs own code for the tag after the merge and for the changelog.

## How publishing starts

- **Decision**: a second job in the same workflow, conditional on `release_created`.
- **Rationale**: a tag created with `GITHUB_TOKEN` does not start other workflows. A job in the same run needs no such trigger, so the personal access token (`RELEASE_PAT`) that `vault-sdk` uses is not needed.
- **Alternatives considered**: a separate workflow on tag push, as in `vault-sdk`. Rejected: it needs a long-lived token with write access.
- **Consequence**: `GITHUB_TOKEN` may open pull requests only if the repository setting allows it; it is off today. Workflows triggered by pull requests would not start for the release pull request. The repository has none.

## npm authentication

- **Decision**: trusted publishing (OIDC).
- **Rationale**: satisfies FR-008. It needs npm 11.5.1 or later, a hosted runner and a `repository.url` that matches the repository; `package.json` already has it. Node.js 24 bundles npm 11.21, so `vault-sdk`'s `npx npm@latest` workaround is not needed.
- **Alternatives considered**: an `NPM_TOKEN` secret. Rejected by FR-008.

## Action versions

- **Decision**: pin each action to a full commit SHA with the version in a comment.
- **Rationale**: the publish job can release to npm, so a moved tag must not change what it runs.

Sources, read on 2026-12-27: READMEs of `googleapis/release-please-action` and `googleapis/release-please` (manifest releaser), npm documentation on trusted publishers.
