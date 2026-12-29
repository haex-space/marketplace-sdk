# Feature Specification: Loading State With Concurrent Requests

**Feature Branch**: `fix/vue-loading-state`
**Created**: 2026-12-29
**Status**: Draft
**Input**: "Fix: isLoading of the Vue composable useMarketplace must stay true while any of its requests is still running. Currently the first request that settles sets it to false."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Loading indicator covers all running requests (Priority: P1)

An application developer starts several requests from one composable instance, for example the extension list and the categories on page load, and shows one loading indicator for them. The indicator stays visible until the last request has finished.

**Why this priority**: It is the whole fix. Today the indicator disappears while data is still on its way, so the page looks complete or empty too early.

**Independent Test**: Start two requests, finish them one after the other, and read the loading state after each step.

**Acceptance Scenarios**:

1. **Given** two running requests, **When** one finishes, **Then** the loading state is still true.
2. **Given** two running requests, **When** both have finished, in either order, **Then** the loading state is false.
3. **Given** two running requests, **When** one fails and the other still runs, **Then** the loading state is true and the error is available.
4. **Given** one request, **When** it succeeds or fails, **Then** the loading state behaves as it does today.

### Edge Cases

- A request started after all earlier ones have finished sets the loading state to true again.
- Two composable instances do not share a loading state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The loading state MUST be true while at least one request of the same composable instance is running.
- **FR-002**: The loading state MUST be false when none is running, whether the requests succeeded or failed.
- **FR-003**: Each composable instance MUST track its own requests only.
- **FR-004**: The public interface of the composable MUST stay unchanged.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In all four acceptance scenarios the loading state matches "at least one request is running".
- **SC-002**: Existing users need no code change to get the fix.
- **SC-003**: The fix reaches users as a new patch version of the published package.

## Assumptions

- Error reporting stays as it is: one error value per instance, cleared when a new request starts. Its behaviour with concurrent requests is not part of this fix.
- Publishing uses the existing release flow and needs no change.
