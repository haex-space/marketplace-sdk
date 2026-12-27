# Tasks: Release through a pull request

**Input**: [spec.md](spec.md), [plan.md](plan.md), [research.md](research.md), [quickstart.md](quickstart.md)

**Tests**: no test suite is requested; the checks are the ones in `quickstart.md`.

## Phase 1: Setup

- [ ] T001 Remove the scripts `release:patch`, `release:minor` and `release:major` from `package.json` and delete their only target, `scripts/release.js`

## Phase 2: Foundational

- [ ] T002 [P] Record version 0.1.6 in `.release-please-manifest.json`
- [ ] T003 [P] Create `release-please-config.json` with `release-type: node`, tags without a component, and `bootstrap-sha` set to the commit of `v0.1.6`

## Phase 3: User Story 1 - Release by merging a pull request (P1)

**Goal**: merging the release pull request tags and publishes the version.

**Independent test**: "First release" in `quickstart.md`.

- [ ] T004 [US1] Create the job `release-please` in `.github/workflows/release.yml`, on push to `main`, with the outputs `release_created` and `tag_name`
- [ ] T005 [US1] Add the job `publish` to `.github/workflows/release.yml`: check out the tag, type check, build, publish through trusted publishing

## Phase 4: User Story 2 - The version follows from the changes (P2)

**Goal**: fixes raise the patch version, features and (below 1.0.0) breaking changes the minor version.

**Independent test**: compare the proposed version with the table in `plan.md`.

- [ ] T006 [US2] Set `bump-minor-pre-major` to `true` in `release-please-config.json`

## Phase 5: User Story 3 - Recover from a failed publish (P3)

**Goal**: publish an existing tag again.

**Independent test**: "Repeat a failed publish" in `quickstart.md`.

- [ ] T007 [US3] Add `workflow_dispatch` with the required input `tag` to `.github/workflows/release.yml`; it runs only `publish`

## Phase 6: Polish

- [ ] T008 Run the checks under "Before the merge" in `specs/001-release-pr-flow/quickstart.md`

## Dependencies

T001 is independent. T002 and T003 can run in parallel and come before T004. T005 needs T004, T006 needs T003, T007 needs T005, T008 comes last.

## Implementation strategy

User Story 1 is the smallest useful version. All stories ship in one pull request, because they share one workflow file. The first real release after the merge and the one-time setup validates the flow end to end.
