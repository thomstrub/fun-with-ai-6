# Tasks: Overdue Todo Items Visual Indicator

**Input**: Design documents from `/specs/001-overdue-todos/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓

**Tests**: Per Constitution Principle II, tests are REQUIRED and must be written FIRST (test-first development is NON-NEGOTIABLE).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

This is a web application with monorepo structure:
- **Frontend**: `packages/frontend/src/`
- **Backend**: `packages/backend/src/` (NO CHANGES for this feature)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Verify repository is on `001-overdue-todos` branch and dependencies are installed
- [ ] T002 [P] Start development servers (frontend on :3000, backend on :5001)
- [ ] T003 [P] Create test data fixtures in packages/frontend/src/__mocks__/todoData.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Create date utility directory structure: packages/frontend/src/utils/ and packages/frontend/src/utils/__tests__/
- [ ] T005 Add overdue color variables to packages/frontend/src/styles/theme.css (light and dark modes)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Visual Identification of Overdue Todos (Priority: P1) 🎯 MVP

**Goal**: Users can instantly recognize incomplete todos with past due dates through distinct visual styling (red/orange text + warning icon)

**Independent Test**: Create todos with past due dates and verify they display with overdue styling that differentiates them from regular todos

### Tests for User Story 1 (REQUIRED per Constitution Principle II) ⚠️

> **CONSTITUTION REQUIREMENT: Write these tests FIRST, ensure they FAIL before implementation**
> Per Constitution Principle II (Test-First Development), tests are NON-NEGOTIABLE.

- [ ] T006 [P] [US1] Create unit tests for isDateOverdue() in packages/frontend/src/utils/__tests__/dateUtils.test.js
- [ ] T007 [P] [US1] Create component tests for TodoCard overdue styling in packages/frontend/src/components/__tests__/TodoCard.test.js
- [ ] T008 [P] [US1] Run tests to verify they FAIL (no implementation yet)

### Implementation for User Story 1

- [ ] T009 [US1] Implement isDateOverdue() utility function in packages/frontend/src/utils/dateUtils.js
- [ ] T010 [US1] Run dateUtils tests to verify implementation passes all test cases
- [ ] T011 [US1] Add overdue CSS classes to packages/frontend/src/components/TodoCard.js styles
- [ ] T012 [US1] Update TodoCard component to compute isOverdue derived state in packages/frontend/src/components/TodoCard.js
- [ ] T013 [US1] Add conditional CSS class application for overdue state in packages/frontend/src/components/TodoCard.js
- [ ] T014 [US1] Add warning icon (⚠️) rendering for overdue todos in packages/frontend/src/components/TodoCard.js
- [ ] T015 [US1] Add aria-label to warning icon for accessibility in packages/frontend/src/components/TodoCard.js
- [ ] T016 [US1] Run TodoCard component tests to verify overdue styling implementation
- [ ] T017 [US1] Create integration test in packages/frontend/src/__tests__/App.test.js for full overdue workflow
- [ ] T018 [US1] Verify all US1 tests pass and overdue styling displays correctly

**Checkpoint**: At this point, User Story 1 should be fully functional - overdue todos display with red/orange text and warning icons

---

## Phase 4: User Story 2 - Real-Time Status Updates (Priority: P2)

**Goal**: Overdue status automatically updates when completion status or due date changes without requiring page refresh

**Independent Test**: Toggle todo completion status and verify overdue indicator immediately appears/disappears

### Tests for User Story 2 (REQUIRED per Constitution Principle II) ⚠️

> **CONSTITUTION REQUIREMENT: Write these tests FIRST, ensure they FAIL before implementation**
> Per Constitution Principle II (Test-First Development), tests are NON-NEGOTIABLE.

- [ ] T019 [P] [US2] Create test for completion status change in packages/frontend/src/components/__tests__/TodoCard.test.js
- [ ] T020 [P] [US2] Create test for due date modification in packages/frontend/src/components/__tests__/TodoCard.test.js
- [ ] T021 [P] [US2] Run tests to verify they FAIL (no state update logic yet)

### Implementation for User Story 2

- [ ] T022 [US2] Verify TodoCard re-renders on prop changes (React's default behavior - no code changes needed)
- [ ] T023 [US2] Add test for immediate overdue removal when todo is completed in packages/frontend/src/__tests__/App.test.js
- [ ] T024 [US2] Add test for immediate overdue removal when due date changes to future in packages/frontend/src/__tests__/App.test.js
- [ ] T025 [US2] Add test for immediate overdue removal when due date is removed in packages/frontend/src/__tests__/App.test.js
- [ ] T026 [US2] Run all US2 tests to verify real-time updates work correctly
- [ ] T027 [US2] Manual testing: Toggle completion status and verify overdue indicator updates instantly

**Checkpoint**: At this point, User Stories 1 AND 2 should both work - overdue indicators appear correctly and update in real-time

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Performance validation, accessibility verification, and final quality checks

- [ ] T028 [P] Add performance monitoring with performance.mark() and performance.measure() in packages/frontend/src/components/TodoCard.js
- [ ] T029 [P] Validate WCAG AA contrast ratios for overdue colors in both light and dark modes
- [ ] T030 [P] Test edge cases: today's date, null dates, invalid dates, very old dates
- [ ] T031 [P] Verify overdue detection completes in <1 second (NFR-001)
- [ ] T032 [P] Verify status updates complete in <500ms (NFR-002)
- [ ] T033 Run manual testing scenarios from packages/frontend/specs/001-overdue-todos/quickstart.md
- [ ] T034 Code cleanup: Remove console logs and development-only performance markers
- [ ] T035 Update README.md documentation if needed
- [ ] T036 Final integration test run for all user stories

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User Story 1 (P1) and User Story 2 (P2) should be implemented sequentially (US2 builds on US1's visual implementation)
- **Polish (Phase 5)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after User Story 1 is complete - Validates that US1's visual indicators update dynamically

### Within Each User Story

- Tests MUST be written and FAIL before implementation (Constitution Principle II)
- Unit tests (dateUtils) before component implementation
- Component tests before integration tests
- All tests must pass before moving to next story

### Parallel Opportunities

- T001, T002, T003 can run in parallel (different activities)
- T004 and T005 can run in parallel (different files)
- T006, T007, T008 can run in parallel (different test files)
- T011 (CSS), T009 (utility) can run in parallel (different files)
- T019, T020, T021 can run in parallel (different test scenarios)
- T028, T029, T030, T031, T032 can run in parallel (different validation activities)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task T006: "Create unit tests for isDateOverdue() in packages/frontend/src/utils/__tests__/dateUtils.test.js"
Task T007: "Create component tests for TodoCard overdue styling in packages/frontend/src/components/__tests__/TodoCard.test.js"

# These can run in parallel since they're in different files

# After tests are written, these can run in parallel:
Task T009: "Implement isDateOverdue() utility function in packages/frontend/src/utils/dateUtils.js"
Task T011: "Add overdue CSS classes to packages/frontend/src/components/TodoCard.js styles"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently with various due dates
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Visual indicators work (MVP!)
3. Add User Story 2 → Test independently → Real-time updates work
4. Add Polish → Performance validated, accessibility verified
5. Each increment adds value without breaking previous functionality

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (tests + implementation)
   - Developer B: Can start preparing User Story 2 tests
3. After US1 complete:
   - Developer A: Polish tasks
   - Developer B: User Story 2 implementation

---

## Notes

- This is a frontend-only feature - NO backend changes required
- All API endpoints remain unchanged (see contracts/api-contracts.md)
- Overdue is a derived property, never stored in database
- Tests must be written FIRST per Constitution Principle II (NON-NEGOTIABLE)
- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at each checkpoint to validate story independently

---

## Total Task Count

- **Phase 1 (Setup)**: 3 tasks
- **Phase 2 (Foundational)**: 2 tasks
- **Phase 3 (User Story 1)**: 13 tasks
- **Phase 4 (User Story 2)**: 9 tasks
- **Phase 5 (Polish)**: 9 tasks
- **Total**: 36 tasks

---

## Task Breakdown by User Story

- **User Story 1 (P1)**: 13 tasks (tests + visual implementation)
- **User Story 2 (P2)**: 9 tasks (tests + dynamic updates)

---

## Parallel Opportunities Identified

- Setup phase: 2 parallel opportunities (T002/T003)
- Foundational phase: 2 parallel opportunities (T004/T005)
- User Story 1: 3 parallel batches (tests, then implementation files)
- User Story 2: 2 parallel batches (tests, then validation)
- Polish phase: 5 parallel opportunities (T028-T032)

---

## Independent Test Criteria

### User Story 1 Test Criteria
- Create a todo with due date = yesterday → Should display with red/orange text + ⚠️ icon
- Create a todo with due date = today → Should NOT display overdue indicator
- Create a todo with due date = tomorrow → Should NOT display overdue indicator
- Create a todo with no due date → Should NOT display overdue indicator
- Complete a todo with past due date → Should NOT display overdue indicator

### User Story 2 Test Criteria
- Mark an overdue todo as complete → Overdue indicator disappears immediately
- Unmark a completed overdue todo as incomplete → Overdue indicator appears immediately
- Change a todo's due date from past to future → Overdue indicator disappears immediately
- Change a todo's due date from future to past → Overdue indicator appears immediately
- Remove due date from an overdue todo → Overdue indicator disappears immediately

---

## Suggested MVP Scope

**MVP = User Story 1 only** (Phase 3)

This delivers the core value: users can instantly identify overdue todos through visual styling. User Story 2 (real-time updates) is a nice-to-have enhancement but React's default behavior may already provide this functionality without additional code.

**MVP Validation**:
1. Create 5 test todos with different due dates (past, today, future, null, completed+past)
2. Verify only incomplete todos with past due dates show red/orange text + ⚠️ icon
3. Verify performance: overdue calculation completes in <1 second
4. Verify accessibility: colors meet WCAG AA contrast ratios

If MVP works well, proceed with User Story 2 for enhanced real-time experience.
