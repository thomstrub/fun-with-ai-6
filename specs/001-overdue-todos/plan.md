# Implementation Plan: Overdue Todo Items Visual Indicator

**Branch**: `001-overdue-todos` | **Date**: 2026-01-29 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-overdue-todos/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement visual indicators for overdue todo items by adding client-side date comparison logic to distinguish incomplete todos with past due dates. The solution uses red/orange text color and warning icons (⚠️ or 🔥) to highlight overdue items, with automatic updates when todo status or dates change. Implementation is frontend-focused with no backend schema changes required.

## Technical Context

**Language/Version**: JavaScript (ES6+) with React 18.x and Node.js v16+  
**Primary Dependencies**: React, React DOM (frontend); Express.js (backend - no changes needed)  
**Storage**: SQLite via better-sqlite3 (backend - no schema changes needed)  
**Testing**: Jest with @testing-library/react for frontend, Jest for backend  
**Target Platform**: Web browser (desktop-focused, Chrome/Firefox/Safari)
**Project Type**: Web application (React frontend + Express.js backend monorepo)  
**Performance Goals**: Overdue identification <1s on render, status updates <500ms  
**Constraints**: WCAG AA contrast ratio (4.5:1 text, 3:1 icons), client-side date comparison using user's local timezone  
**Scale/Scope**: Single-user todo app, <100 todos expected, minimal state management complexity

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Initial Check (Before Phase 0)**: ✅ PASSED  
**Post-Design Check (After Phase 1)**: ✅ PASSED

Verify compliance with principles from `.specify/memory/constitution.md`:

- [x] **Code Quality (I)**: Feature design follows DRY, KISS, SOLID principles - Date comparison utility will be extracted to shared function (`dateUtils.js`), TodoCard remains single-responsibility (display only)
- [x] **Test-First (II)**: Tests will be written before implementation (NON-NEGOTIABLE) - Detailed test cases documented in quickstart.md, unit tests for date utility, integration tests for visual indicators
- [x] **Testing Strategy (III)**: Both unit and integration tests planned - Date comparison logic (unit tests in `dateUtils.test.js`), TodoCard rendering (component tests in `TodoCard.test.js`), full workflow (integration tests in `App.test.js`), performance metrics (console logging in development)
- [x] **Naming & Formatting (IV)**: Code will follow project conventions - camelCase for functions (`isDateOverdue`, `formatDate`), PascalCase for components (`TodoCard`), CSS classes follow BEM-like naming (`.todo-card.overdue`, `.overdue-icon`)
- [x] **Simplicity (V)**: Feature scope is focused; no unnecessary complexity or YAGNI violations - Client-side only (no backend changes), no filtering/sorting features added, no new dependencies, uses native Date API and Unicode emoji
- [x] **Technology Stack**: Uses approved technologies (React, Express.js, Jest) - No new dependencies required, leverages existing React hooks, CSS custom properties, and Jest with @testing-library/react
- [x] **Architecture**: Fits monorepo structure (frontend/backend separation) - Changes isolated to `packages/frontend/` only, backend (`packages/backend/`) completely untouched, no API modifications

**Post-Design Verification**:
- ✅ `research.md` completed - All technical unknowns resolved (date comparison, performance monitoring, accessibility, icon selection)
- ✅ `data-model.md` completed - Overdue as derived property, zero schema changes
- ✅ `contracts/api-contracts.md` completed - Confirmed no API changes required
- ✅ `quickstart.md` completed - Test-first implementation workflow documented
- ✅ Agent context updated - Technology stack documented in `.github/agents/copilot-instructions.md`

*All gates passed. No complexity justification required.*

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
packages/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── index.js
│   │   └── services/
│   │       └── todoService.js (NO CHANGES - existing)
│   └── __tests__/
│       └── app.test.js (NO CHANGES - existing)
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TodoCard.js (MODIFIED - add overdue visual styling)
    │   │   ├── TodoForm.js (NO CHANGES - existing)
    │   │   ├── TodoList.js (NO CHANGES - existing)
    │   │   └── __tests__/
    │   │       ├── TodoCard.test.js (MODIFIED - add overdue tests)
    │   │       └── [other test files] (existing)
    │   ├── utils/
    │   │   ├── dateUtils.js (NEW - date comparison utilities)
    │   │   └── __tests__/
    │   │       └── dateUtils.test.js (NEW - date utility tests)
    │   ├── styles/
    │   │   └── theme.css (MODIFIED - add overdue color variables)
    │   ├── App.js (NO CHANGES - existing)
    │   └── index.js (NO CHANGES - existing)
    └── __tests__/
        └── App.test.js (MODIFIED - add overdue integration tests)
```

**Structure Decision**: Web application (Option 2) - This is an existing monorepo with frontend (React) and backend (Express.js) packages. The overdue feature is frontend-only, requiring no backend API changes. New files are limited to date utility functions and tests. Modified files include TodoCard component for visual rendering and theme.css for styling.

## Complexity Tracking

**No complexity violations detected.**

All Constitution principles followed without exceptions. This is a straightforward client-side enhancement using existing technologies and following established patterns.

---

## Phase Completion Summary

### ✅ Phase 0: Research (COMPLETE)
- [x] Date comparison strategy defined (client-side, local timezone)
- [x] Performance monitoring approach selected (Performance API)
- [x] Accessibility strategy confirmed (WCAG AA colors + emoji icon)
- [x] Icon selection finalized (⚠️ Unicode emoji)
- [x] React update strategy documented (derived state from props)
- [x] Testing strategy defined (Jest + @testing-library/react)
- [x] All unknowns from Technical Context resolved

**Output**: `research.md` - 6 research questions answered with decisions, rationale, and alternatives

### ✅ Phase 1: Design & Contracts (COMPLETE)
- [x] Data model documented (`data-model.md`)
  - Overdue defined as derived property (not stored)
  - Truth table for overdue calculation
  - State transitions mapped
  - Edge cases identified
- [x] API contracts documented (`contracts/api-contracts.md`)
  - Confirmed zero API changes required
  - All existing endpoints remain unchanged
  - Client-side enrichment pattern defined
- [x] Quickstart guide created (`quickstart.md`)
  - Test-first workflow documented
  - Step-by-step implementation instructions
  - Manual testing procedures
  - Performance validation steps
- [x] Agent context updated
  - Technology stack added to `.github/agents/copilot-instructions.md`
  - JavaScript (ES6+), React 18.x, Node.js v16+ documented
  - SQLite and testing stack documented

**Outputs**:
- `data-model.md` - Entity definition with derived property
- `contracts/api-contracts.md` - API contract documentation (no changes)
- `quickstart.md` - Implementation workflow guide
- `.github/agents/copilot-instructions.md` - Updated agent context

### ⏸️ Phase 2: Task Breakdown (DEFERRED)
Per speckit.plan instructions, Phase 2 (task breakdown) is handled by a separate command (`/speckit.tasks`). This command stops after Phase 1 planning.

**Next Step**: Run `/speckit.tasks` to generate `tasks.md` with detailed implementation tasks

---

## Planning Status: ✅ COMPLETE

All planning phases completed successfully. Implementation can proceed with:
1. Test-first development workflow (documented in quickstart.md)
2. Clear technical decisions (documented in research.md)
3. Well-defined data model (documented in data-model.md)
4. Zero API changes (documented in contracts/api-contracts.md)
5. Constitution compliance verified (all gates passed)

**Ready for**: `/speckit.tasks` command to generate detailed task breakdown
