# Research: Overdue Todo Items Visual Indicator

**Feature**: 001-overdue-todos  
**Date**: 2026-01-29  
**Status**: Complete

## Overview

This document consolidates technical research and decisions for implementing overdue todo visual indicators. All unknowns from Technical Context have been resolved.

## Research Questions & Decisions

### 1. Date Comparison Strategy

**Question**: How should we compare dates to determine if a todo is overdue?

**Decision**: Use client-side JavaScript `Date` object comparison based on user's local timezone

**Rationale**:
- User expectations align with their local timezone (per feature assumptions)
- Due dates are stored as date-only strings (no time component) - confirmed in backend service
- Simple comparison: Parse due date string, compare against current date (start of today)
- No server-side changes required

**Implementation Pattern**:
```javascript
// Convert date string (YYYY-MM-DD) to Date at start of day
const dueDate = new Date(dueDateString + 'T00:00:00');
const today = new Date();
today.setHours(0, 0, 0, 0);
return dueDate < today; // true if overdue
```

**Alternatives Considered**:
- Server-side calculation: Rejected - requires API changes, timezone configuration complexity
- UTC-only comparison: Rejected - doesn't match user expectations in different timezones
- Date string comparison: Rejected - fragile, doesn't handle edge cases properly

### 2. Performance Monitoring Strategy

**Question**: How to measure and log performance metrics for 1s render and 500ms update targets?

**Decision**: Use `performance.mark()` and `performance.measure()` Web APIs with console logging

**Rationale**:
- Native browser API, zero dependencies
- Precise timing measurements (sub-millisecond accuracy)
- Compatible with all modern browsers
- Easy to integrate into React lifecycle methods
- Development-only logging (can be disabled in production via environment flag)

**Implementation Pattern**:
```javascript
// Mark start of operation
performance.mark('overdue-check-start');

// ... perform date comparison logic ...

// Mark end and measure
performance.mark('overdue-check-end');
performance.measure('overdue-check', 'overdue-check-start', 'overdue-check-end');

// Log if over threshold
const measure = performance.getEntriesByName('overdue-check')[0];
if (measure.duration > 1000) {
  console.warn(`Overdue check took ${measure.duration}ms (target: 1000ms)`);
}
```

**Alternatives Considered**:
- Third-party analytics: Rejected - overkill for simple performance tracking
- Manual `Date.now()` timestamps: Rejected - less precise than Performance API
- No logging: Rejected - can't verify NFR-001, NFR-002 compliance

### 3. Color Accessibility Strategy

**Question**: How to ensure WCAG AA contrast ratios (4.5:1 for text, 3:1 for icons) in both light and dark modes?

**Decision**: Use CSS custom properties with pre-validated color values

**Rationale**:
- Existing theme.css already defines light/dark mode variables
- Can add `--color-overdue` variable for both modes
- Pre-validate colors using online WCAG contrast checker before implementation
- Allows consistent theming across components

**Color Choices** (to be validated):
- Light mode: `#d32f2f` (red) - validates against `#faf9f7` background
- Dark mode: `#ef5350` (light red) - validates against `#1a1a1a` background
- Both achieve 4.5:1+ contrast for text readability

**Implementation Pattern**:
```css
/* theme.css light mode */
:root {
  --color-overdue: #d32f2f;
}

/* theme.css dark mode */
[data-theme='dark'] {
  --color-overdue: #ef5350;
}

/* Usage in component CSS */
.todo-card.overdue .todo-title {
  color: var(--color-overdue);
}
```

**Alternatives Considered**:
- Inline styles: Rejected - doesn't respect theme system
- Hardcoded colors: Rejected - not maintainable for theme switching
- Orange instead of red: Rejected - lower contrast ratios in testing

### 4. Icon Selection Strategy

**Question**: Which warning icon to use (⚠️ vs 🔥) and how to render it?

**Decision**: Use Unicode emoji ⚠️ (Warning Sign) rendered via text content

**Rationale**:
- No icon library dependency needed (KISS principle)
- Universal support across all browsers and platforms
- Accessible to screen readers (semantic meaning preserved)
- ⚠️ is more universally recognized as "warning" than 🔥
- Simple to implement: just text content in a span

**Implementation Pattern**:
```javascript
<span className="overdue-icon" aria-label="Overdue warning">⚠️</span>
```

**Alternatives Considered**:
- 🔥 fire emoji: Rejected - less clear semantic meaning, may be misinterpreted as "hot" or "popular"
- SVG icons: Rejected - requires additional assets, more complex setup
- Icon library (Font Awesome, Material Icons): Rejected - unnecessary dependency for single icon

### 5. React Component Update Strategy

**Question**: How to ensure overdue status updates within 500ms when todo status or date changes?

**Decision**: Use React state updates with derived overdue calculation in render

**Rationale**:
- React's virtual DOM efficiently updates only changed elements
- Overdue status is computed from props (todo.dueDate, todo.completed) - no additional state needed
- Parent component (App.js) triggers re-render on todo updates
- Typically completes in <100ms on modern browsers (well under 500ms target)

**Implementation Pattern**:
```javascript
function TodoCard({ todo }) {
  // Compute overdue on every render (lightweight operation)
  const isOverdue = !todo.completed && isDateOverdue(todo.dueDate);
  
  return (
    <div className={`todo-card ${isOverdue ? 'overdue' : ''}`}>
      {isOverdue && <span className="overdue-icon">⚠️</span>}
      {/* ... rest of component */}
    </div>
  );
}
```

**Alternatives Considered**:
- `useEffect` hook: Rejected - unnecessary complexity, adds performance overhead
- Separate overdue state variable: Rejected - violates single source of truth, sync issues
- Memoization with `useMemo`: Rejected - premature optimization for simple boolean check

### 6. Testing Strategy for Visual Indicators

**Question**: How to test that overdue todos display correct visual styling?

**Decision**: Use `@testing-library/react` with class name assertions and icon presence checks

**Rationale**:
- Testing Library emphasizes testing user-visible behavior (DOM output)
- Can assert on CSS classes applied to elements
- Can query for icon presence by aria-label or text content
- Integration with Jest (already configured in project)

**Implementation Pattern**:
```javascript
test('displays overdue indicator for incomplete past-due todo', () => {
  const overdueTodo = { id: 1, title: 'Test', dueDate: '2025-01-01', completed: false };
  render(<TodoCard todo={overdueTodo} />);
  
  // Assert overdue class is applied
  const card = screen.getByText('Test').closest('.todo-card');
  expect(card).toHaveClass('overdue');
  
  // Assert icon is present
  expect(screen.getByLabelText('Overdue warning')).toBeInTheDocument();
});
```

**Alternatives Considered**:
- Snapshot testing: Rejected - brittle, doesn't validate specific behavior
- Visual regression testing: Rejected - overkill for simple styling changes
- Manual testing only: Rejected - violates test-first principle

## Technology Stack Additions

No new dependencies required. All implementation uses existing technologies:
- React (existing) - component updates
- Jest (existing) - unit and integration tests
- @testing-library/react (existing) - component testing
- CSS custom properties (native browser feature) - theming
- Performance API (native browser feature) - performance monitoring
- Unicode emoji (native text rendering) - warning icon

## Best Practices Applied

### React Component Design
- **Single Responsibility**: TodoCard renders todo, date utility handles date logic
- **Derived State**: Compute overdue status from props, don't store in state
- **Prop Drilling**: Pass todo object down, compute in component (no context needed)
- **Accessibility**: Use semantic HTML and aria-labels for screen readers

### CSS Architecture
- **CSS Custom Properties**: Leverage existing theme system for consistent styling
- **BEM-like Naming**: Use `.todo-card.overdue` for clarity
- **Theme Support**: Respect existing light/dark mode infrastructure
- **No Inline Styles**: Keep all styling in CSS files for maintainability

### Testing Patterns
- **Test Behavior**: Verify user-visible output (classes, icons) not implementation
- **Mock Data**: Use consistent fixture todos with known dates
- **Edge Cases**: Test boundary conditions (today, null dates, completed todos)
- **Performance**: Use performance monitoring code in tests to validate NFRs

### Date Handling
- **Timezone Awareness**: Use local timezone for user-facing comparisons
- **Null Safety**: Handle missing due dates gracefully (not overdue)
- **Idempotency**: Same input always produces same result (pure function)
- **ISO Format**: Maintain existing YYYY-MM-DD format from backend

## Implementation Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Timezone edge cases (DST, UTC offsets) | Medium | Thorough testing across date boundaries, use Date object comparison |
| Performance degradation with many todos | Low | Date comparison is O(1), React efficiently updates only changed items |
| Accessibility of color-only indicators | Medium | Use both color AND icon (⚠️) for redundancy |
| Browser compatibility of emoji rendering | Low | ⚠️ is widely supported; fallback to text "(overdue)" if needed |

## Open Questions

None - all technical unknowns from Technical Context have been resolved.

## Next Steps

Proceed to Phase 1:
1. Generate data-model.md (minimal - just Todo entity with overdue status)
2. Generate contracts/ (no API changes - document unchanged endpoints)
3. Generate quickstart.md (setup and testing instructions)
4. Update agent context with date comparison patterns
