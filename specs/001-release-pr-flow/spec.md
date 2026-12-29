# Feature Specification: Release through a pull request

**Feature Branch**: `feat/release-pr-flow`

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "Rebuild the release script to a flow with a pull request"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Release by merging a pull request (Priority: P1)

The maintainer releases a new version by merging a release pull request. The pull request shows the next version and what changed. After the merge, the version is tagged and the package is published without further manual steps.

**Why this priority**: This replaces the current release, which commits and pushes directly to the default branch and is blocked by the repository's rules.

**Independent Test**: Merge a release pull request and check that the tag exists and the registry serves the new version.

**Acceptance Scenarios**:

1. **Given** unreleased features or fixes on the default branch, **When** the release preparation runs, **Then** one open pull request proposes the next version and lists the changes.
2. **Given** an open release pull request, **When** the maintainer merges it, **Then** the merged state is tagged and exactly that state is published.
3. **Given** an open release pull request, **When** nobody merges it, **Then** nothing is tagged or published.

---

### User Story 2 - The version follows from the changes (Priority: P2)

The maintainer does not choose patch, minor or major by hand. The next version is derived from the commit messages since the last release and can be corrected before the merge.

**Why this priority**: The repository now requires typed commit messages, so the information already exists. Releasing works without it, but with more manual work.

**Independent Test**: Land a fix and check that the proposed version is a patch; land a feature and check that the proposal is updated.

**Acceptance Scenarios**:

1. **Given** version 0.1.6 and only fixes since then, **When** the release is prepared, **Then** the proposed version is 0.1.7.
2. **Given** an open release pull request, **When** further changes land, **Then** the same pull request is updated and no second one is opened.

---

### User Story 3 - Recover from a failed publish (Priority: P3)

If publishing fails after the merge, the maintainer can repeat it for the same version without a new version bump.

**Why this priority**: Rare, but otherwise a version stays tagged and unpublished.

**Independent Test**: Trigger the publish step again for a tagged, unpublished version.

**Acceptance Scenarios**:

1. **Given** a tagged version whose publish failed, **When** the maintainer repeats the publish, **Then** that version is published from the tagged state.

### Edge Cases

- Only changes without release relevance (for example documentation) landed: no release pull request is proposed.
- Commits from before the adoption do not follow the message format: they do not block the first release.
- Type check or build fails: nothing is published.
- The version is already in the registry: the publish fails visibly and changes nothing.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The release MUST reach the default branch only through a pull request.
- **FR-002**: The release MUST NOT require a commit in the primary checkout or a direct push to the default branch.
- **FR-003**: The proposed version MUST be derived from the typed commit messages since the last release, starting from 0.1.6.
- **FR-004**: The maintainer MUST be able to override the proposed version before the release.
- **FR-005**: Merging the release pull request MUST create the tag `v<version>`, matching the existing tag format.
- **FR-006**: The package MUST be published only from a tagged state, after type check and build succeed.
- **FR-007**: The maintainer MUST be able to repeat a failed publish for an existing tag.
- **FR-008**: The release MUST NOT need a long-lived registry credential stored in the repository or on a developer's machine.
- **FR-009**: The previous local release commands and their script MUST be removed, so that only one release path exists.
- **FR-010**: Each release MUST add its changes to a changelog in the repository.
- **FR-011**: The release commit message MUST follow the repository's commit message format.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A release takes one manual action from the maintainer: merging the pull request.
- **SC-002**: 100% of releases after the change have a merged pull request, a tag and a published package with the same version.
- **SC-003**: No release needs a bypass of the repository's commit checks.
- **SC-004**: A failed publish can be repeated without changing any file.

## Assumptions

- The flow matches the one the sibling repository `haex-space/vault-sdk` uses.
- The maintainer sets up the one-time access rights at the hosting platform and the registry; these cannot be created from the repository.
- Prereleases, release branches and several packages are out of scope.
- A test suite and a linter are out of scope; the repository has neither today.
