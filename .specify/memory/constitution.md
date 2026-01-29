<!--
SYNC IMPACT REPORT - Constitution v1.0.0 (2026-01-29)
======================================================

VERSION CHANGE: INITIAL → 1.0.0
BUMP RATIONALE: Initial constitution creation based on existing project documentation

PRINCIPLES DEFINED:
  ✓ I. Code Quality & Maintainability (DRY, KISS, SOLID)
  ✓ II. Test-First Development (NON-NEGOTIABLE)
  ✓ III. Comprehensive Testing Strategy
  ✓ IV. Clear Naming & Formatting Conventions
  ✓ V. Simplicity & Focused Scope

SECTIONS ADDED:
  ✓ Technology Stack & Architecture
  ✓ Development Workflow & Quality Gates

TEMPLATE CONSISTENCY STATUS:
  ✅ .specify/templates/plan-template.md - Updated Constitution Check with specific gates
  ✅ .specify/templates/spec-template.md - Requirements align with FR/NFR patterns
  ✅ .specify/templates/tasks-template.md - Updated to enforce test-first as REQUIRED per Principle II
  ⚠️  Agent files (.github/agents/*.md) - Not reviewed (optional future enhancement)

FOLLOW-UP ACTIONS:
  - None required - all placeholders filled and templates synchronized
  - Optional: Review agent files for consistency in future minor version
  - Optional: Consider adding performance benchmarks section if needed
-->

# Copilot Bootcamp Todo App Constitution

## Core Principles

### I. Code Quality & Maintainability

All code MUST follow quality principles that ensure long-term maintainability and team collaboration:

- **DRY (Don't Repeat Yourself)**: Extract common code into shared functions, components, or utilities. No duplicated logic across the codebase.
- **KISS (Keep It Simple)**: Prefer simple, straightforward implementations. Code must be readable at first glance. Avoid premature optimization.
- **SOLID Principles**: Single Responsibility (one reason to change), Open/Closed (extend without modification), clear interfaces, and dependency injection where appropriate.
- **Meaningful Naming**: Use `camelCase` for variables/functions, `PascalCase` for components/classes, `UPPER_SNAKE_CASE` for constants. Names must clearly indicate purpose.
- **Single Responsibility**: Each module, component, or function has one well-defined purpose.

**Rationale**: Maintainable code reduces bugs, enables faster feature development, and makes onboarding easier. Quality principles are non-negotiable for sustainable development.

### II. Test-First Development (NON-NEGOTIABLE)

Testing is mandatory and follows a strict test-first approach:

- **Tests Before Implementation**: Write tests that describe expected behavior before writing implementation code.
- **Test Behavior, Not Implementation**: Tests verify what code does, not how it does it. Tests should survive refactoring.
- **Coverage Target**: 80%+ code coverage across all packages. Critical user workflows require 100% coverage.
- **Descriptive Test Names**: Test names must clearly indicate what is being tested using plain language.
- **Arrange-Act-Assert Pattern**: All tests follow AAA structure for clarity.
- **Independent Tests**: Tests must not depend on other tests or shared state. Each test sets up and cleans up its own data.

**Rationale**: Test-first development catches bugs early, documents expected behavior, and enables confident refactoring. This is the foundation of code reliability.

### III. Comprehensive Testing Strategy

Testing spans multiple levels to ensure quality at all layers:

- **Unit Tests**: Test individual components, functions, and utilities in isolation. Mock all dependencies.
- **Integration Tests**: Test component interactions, API communication, and data flow between services.
- **Test Isolation**: Use fixtures and mock data consistently. No external dependencies in tests.
- **Fast Execution**: Tests must run quickly to enable frequent execution during development.
- **Maintainable Tests**: Extract common setup into utilities. Keep test code as clean as production code.

**Rationale**: Multi-level testing catches different classes of bugs. Unit tests catch logic errors, integration tests catch communication issues, and both together ensure system reliability.

### IV. Clear Naming & Formatting Conventions

Consistent formatting and naming ensure codebase readability:

- **Indentation**: 2 spaces for all files (JavaScript, JSON, CSS, Markdown).
- **Line Length**: Keep lines under 100 characters where practical.
- **Import Organization**: External libraries → Internal modules → Styles. Separate groups with blank lines.
- **File Structure**: Imports → Constants → Utilities → Main component/class → Helpers → Exports.
- **No Trailing Whitespace**: Clean line endings throughout.
- **Linting**: ESLint rules must pass. Address all errors and warnings before committing.

**Rationale**: Consistent formatting eliminates cognitive overhead when reading code. Developers can focus on logic rather than deciphering style variations.

### V. Simplicity & Focused Scope

Features and implementations must remain simple and focused:

- **YAGNI (You Aren't Gonna Need It)**: Don't build features until they're needed. No speculative development.
- **Clear Scope**: Each feature has explicit functional requirements. No scope creep without documented approval.
- **Minimal UI**: Focus on core functionality over visual complexity. Desktop-first, no mobile optimization required initially.
- **Single-User Focus**: No multi-user, authentication, or collaboration features unless explicitly specified.
- **No Advanced Features**: Avoid bulk operations, undo/redo, categories, or filtering unless in requirements.

**Rationale**: Simplicity reduces bugs, speeds development, and keeps the codebase maintainable. Features can be added iteratively based on actual user needs.

## Technology Stack & Architecture

### Monorepo Structure

The project uses npm workspaces to organize frontend and backend:

- **Frontend**: React application in `packages/frontend/`
- **Backend**: Express.js API server in `packages/backend/`
- **Shared Scripts**: Root-level `package.json` manages workspace commands

### Technology Choices

- **Frontend**: React, React DOM, CSS, Jest for testing
- **Backend**: Node.js, Express.js, Jest for testing
- **Runtime**: Node.js v16 or higher, npm v7 or higher
- **Persistence**: Backend API with in-memory or file-based storage (no database schema changes beyond basic needs)

### File Organization

- **Frontend**: `src/components/` for reusable UI, `src/services/` for API clients, `src/utils/` for utilities
- **Backend**: `src/routes/` for endpoints, `src/controllers/` for logic, `src/services/` for data access
- **Tests**: Colocated in `__tests__/` directories alongside source files

**Rationale**: Monorepo enables coordinated frontend/backend development. Clear separation of concerns makes the codebase navigable.

## Development Workflow & Quality Gates

### Code Quality Gates

Before ANY code is committed or reviewed:

- [ ] All ESLint errors and warnings resolved
- [ ] No `console.log` statements in production code
- [ ] Imports organized correctly (external → internal → styles)
- [ ] Code follows naming conventions
- [ ] DRY principle applied (no code duplication)
- [ ] Single Responsibility Principle verified
- [ ] Error handling implemented where needed

### Testing Gates

Before ANY pull request is opened:

- [ ] Tests written for new functionality (test-first)
- [ ] All tests pass locally
- [ ] Code coverage meets 80% minimum threshold
- [ ] Critical paths have 100% coverage
- [ ] Tests are independent and reproducible
- [ ] Mock data and fixtures used consistently

### Git Practices

- **Atomic Commits**: Each commit represents one logical change
- **Descriptive Messages**: Commit messages explain "why" not just "what" (format: `feat: description`, `fix: description`, `test: description`)
- **Feature Branches**: Use branches for all work (e.g., `feature/todo-editing`)
- **Pull Requests**: All code goes through PR review before merging
- **Clean History**: Squash commits when appropriate to keep history readable

### Code Review Checklist

All PRs must verify:

- [ ] Constitution principles followed
- [ ] Tests written and passing
- [ ] Code quality gates passed
- [ ] No linting errors
- [ ] Documentation updated (if applicable)
- [ ] Functional requirements met per spec
- [ ] No unnecessary complexity added

## Governance

This constitution supersedes all other development practices and guidelines. All team members, AI assistants, and contributors MUST adhere to these principles.

### Amendment Process

1. **Proposal**: Amendments must be documented with clear rationale
2. **Review**: Technical leads review for alignment with project goals
3. **Approval**: Amendments require explicit approval before adoption
4. **Migration**: If amendments affect existing code, a migration plan is required

### Versioning Policy

Constitution follows semantic versioning (MAJOR.MINOR.PATCH):

- **MAJOR**: Backward incompatible changes, principle removals/redefinitions
- **MINOR**: New principles added, material expansions of guidance
- **PATCH**: Clarifications, wording improvements, non-semantic fixes

### Compliance Verification

- All PRs and code reviews must verify compliance with this constitution
- Complexity and deviations must be explicitly justified in design documents
- Test-first development is NON-NEGOTIABLE; violations block PR approval
- Refer to documentation in `docs/` directory for detailed guidance on each principle

### Related Documentation

- **Coding Guidelines**: `docs/coding-guidelines.md` - Detailed style and quality guidance
- **Testing Guidelines**: `docs/testing-guidelines.md` - Comprehensive testing strategy
- **Functional Requirements**: `docs/functional-requirements.md` - Feature scope and requirements
- **UI Guidelines**: `docs/ui-guidelines.md` - Design system and visual standards
- **Project Overview**: `docs/project-overview.md` - Architecture and setup instructions

**Version**: 1.0.0 | **Ratified**: 2026-01-29 | **Last Amended**: 2026-01-29
