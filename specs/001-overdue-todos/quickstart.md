# Quickstart Guide: Overdue Todo Items Visual Indicator

**Feature**: 001-overdue-todos  
**Date**: 2026-01-29  
**Branch**: `001-overdue-todos`

## Overview

This guide provides step-by-step instructions for implementing the overdue todo visual indicator feature. The feature adds red/orange text color and warning icons (⚠️) to incomplete todos with past due dates.

## Prerequisites

- Node.js v16+ and npm v7+ installed
- Git repository cloned and on `001-overdue-todos` branch
- Familiarity with React, Jest, and CSS

## Development Environment Setup

### 1. Verify Branch

```bash
# Check current branch
git branch --show-current
# Expected output: 001-overdue-todos

# If not on feature branch, create it
git checkout -b 001-overdue-todos
```

### 2. Install Dependencies

```bash
# From repository root
npm install

# Verify installations
npm list react react-dom jest
```

### 3. Start Development Servers

```bash
# Terminal 1: Start both frontend and backend
npm run start

# Expected output:
# Backend server running on http://localhost:5001
# Frontend server running on http://localhost:3000
```

### 4. Verify Initial State

- Open browser: http://localhost:3000
- Create a few test todos with different due dates:
  - One with yesterday's date
  - One with today's date
  - One with tomorrow's date
  - One with no due date
- **Expected**: All todos currently display with standard styling (no overdue indicators yet)

---

## Implementation Workflow

### Phase 1: Create Date Utility (Test-First)

#### 1.1 Create Test File

```bash
mkdir -p packages/frontend/src/utils/__tests__
touch packages/frontend/src/utils/__tests__/dateUtils.test.js
```

#### 1.2 Write Tests for Date Utility

**File**: `packages/frontend/src/utils/__tests__/dateUtils.test.js`

```javascript
import { isDateOverdue } from '../dateUtils';

describe('isDateOverdue', () => {
  test('returns true for past date', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const pastDate = yesterday.toISOString().split('T')[0];
    
    expect(isDateOverdue(pastDate)).toBe(true);
  });

  test('returns false for today', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(isDateOverdue(today)).toBe(false);
  });

  test('returns false for future date', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const futureDate = tomorrow.toISOString().split('T')[0];
    
    expect(isDateOverdue(futureDate)).toBe(false);
  });

  test('returns false for null date', () => {
    expect(isDateOverdue(null)).toBe(false);
  });

  test('returns false for undefined date', () => {
    expect(isDateOverdue(undefined)).toBe(false);
  });

  test('returns false for empty string', () => {
    expect(isDateOverdue('')).toBe(false);
  });

  test('returns false for invalid date string', () => {
    expect(isDateOverdue('invalid-date')).toBe(false);
  });
});
```

#### 1.3 Run Tests (Should Fail)

```bash
npm test -- dateUtils.test.js

# Expected: All tests fail (module not found)
```

#### 1.4 Implement Date Utility

**File**: `packages/frontend/src/utils/dateUtils.js`

```javascript
/**
 * Date utility functions for todo app
 */

/**
 * Checks if a date is overdue (before today)
 * @param {string|null|undefined} dateString - ISO date string (YYYY-MM-DD)
 * @returns {boolean} True if date is in the past, false otherwise
 */
export function isDateOverdue(dateString) {
  // Handle null, undefined, or empty string
  if (!dateString || typeof dateString !== 'string' || dateString.trim() === '') {
    return false;
  }

  try {
    // Parse due date at start of day (local timezone)
    const dueDate = new Date(dateString + 'T00:00:00');
    
    // Check if date is valid
    if (isNaN(dueDate.getTime())) {
      return false;
    }

    // Get today at start of day (local timezone)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Compare dates
    return dueDate < today;
  } catch (error) {
    // Handle any parsing errors
    console.error('Error parsing date:', error);
    return false;
  }
}
```

#### 1.5 Run Tests (Should Pass)

```bash
npm test -- dateUtils.test.js

# Expected: All tests pass ✓
```

---

### Phase 2: Add Styling (Theme)

#### 2.1 Update Theme CSS

**File**: `packages/frontend/src/styles/theme.css`

Add overdue color variables to existing theme:

```css
/* Light mode (existing variables + new) */
:root {
  /* ... existing variables ... */
  
  /* Overdue indicator colors */
  --color-overdue: #d32f2f;        /* Red for overdue text */
  --color-overdue-bg: #ffebee;     /* Light red background (optional) */
}

/* Dark mode (existing variables + new) */
[data-theme='dark'] {
  /* ... existing variables ... */
  
  /* Overdue indicator colors */
  --color-overdue: #ef5350;        /* Light red for dark mode */
  --color-overdue-bg: #5d2323;     /* Dark red background (optional) */
}

/* Overdue styling */
.todo-card.overdue {
  border-left: 3px solid var(--color-overdue);
}

.todo-card.overdue .todo-title {
  color: var(--color-overdue);
  font-weight: 600;
}

.overdue-icon {
  font-size: 18px;
  margin-right: 8px;
  vertical-align: middle;
  display: inline-block;
}
```

---

### Phase 3: Update TodoCard Component (Test-First)

#### 3.1 Write Tests for TodoCard

**File**: `packages/frontend/src/components/__tests__/TodoCard.test.js`

Add new tests at end of existing file:

```javascript
// Add these tests to existing TodoCard.test.js

describe('Overdue indicator', () => {
  test('displays overdue styling for incomplete past-due todo', () => {
    const overdueTodo = {
      id: 1,
      title: 'Overdue Task',
      dueDate: '2025-01-01', // Past date
      completed: false,
      createdAt: '2025-01-01T00:00:00Z'
    };

    render(<TodoCard todo={overdueTodo} onToggle={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />);

    const card = screen.getByText('Overdue Task').closest('.todo-card');
    expect(card).toHaveClass('overdue');
  });

  test('displays warning icon for overdue todo', () => {
    const overdueTodo = {
      id: 1,
      title: 'Overdue Task',
      dueDate: '2025-01-01',
      completed: false,
      createdAt: '2025-01-01T00:00:00Z'
    };

    render(<TodoCard todo={overdueTodo} onToggle={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />);

    expect(screen.getByLabelText('Overdue warning')).toBeInTheDocument();
  });

  test('does NOT show overdue styling for completed past-due todo', () => {
    const completedTodo = {
      id: 1,
      title: 'Completed Task',
      dueDate: '2025-01-01',
      completed: true, // Completed
      createdAt: '2025-01-01T00:00:00Z'
    };

    render(<TodoCard todo={completedTodo} onToggle={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />);

    const card = screen.getByText('Completed Task').closest('.todo-card');
    expect(card).not.toHaveClass('overdue');
    expect(screen.queryByLabelText('Overdue warning')).not.toBeInTheDocument();
  });

  test('does NOT show overdue styling for todo without due date', () => {
    const noDueDateTodo = {
      id: 1,
      title: 'No Due Date',
      dueDate: null,
      completed: false,
      createdAt: '2025-01-01T00:00:00Z'
    };

    render(<TodoCard todo={noDueDateTodo} onToggle={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />);

    const card = screen.getByText('No Due Date').closest('.todo-card');
    expect(card).not.toHaveClass('overdue');
  });

  test('does NOT show overdue styling for todo due today', () => {
    const todayTodo = {
      id: 1,
      title: 'Due Today',
      dueDate: new Date().toISOString().split('T')[0], // Today
      completed: false,
      createdAt: '2025-01-01T00:00:00Z'
    };

    render(<TodoCard todo={todayTodo} onToggle={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />);

    const card = screen.getByText('Due Today').closest('.todo-card');
    expect(card).not.toHaveClass('overdue');
  });
});
```

#### 3.2 Run Tests (Should Fail)

```bash
npm test -- TodoCard.test.js

# Expected: New tests fail (overdue class not applied, icon not rendered)
```

#### 3.3 Implement TodoCard Changes

**File**: `packages/frontend/src/components/TodoCard.js`

Add import and overdue logic:

```javascript
import React, { useState } from 'react';
import { isDateOverdue } from '../utils/dateUtils'; // Add import

function TodoCard({ todo, onToggle, onEdit, onDelete, isLoading }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');
  const [editError, setEditError] = useState(null);

  // Compute overdue status
  const isOverdue = !todo.completed && isDateOverdue(todo.dueDate);

  // ... existing handler functions ...

  if (isEditing) {
    // ... existing edit mode rendering ...
  }

  return (
    <div className={`todo-card ${isOverdue ? 'overdue' : ''}`}> {/* Add overdue class */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        disabled={isLoading}
        className="todo-checkbox"
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="todo-content">
        {isOverdue && ( {/* Add warning icon */}
          <span className="overdue-icon" aria-label="Overdue warning">
            ⚠️
          </span>
        )}
        <h3 className={`todo-title ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </h3>
        {todo.dueDate && (
          <p className="todo-due-date">Due: {formatDate(todo.dueDate)}</p>
        )}
      </div>
      {/* ... existing action buttons ... */}
    </div>
  );
}

export default TodoCard;
```

#### 3.4 Run Tests (Should Pass)

```bash
npm test -- TodoCard.test.js

# Expected: All tests pass ✓
```

---

### Phase 4: Integration Testing

#### 4.1 Add Integration Tests

**File**: `packages/frontend/src/__tests__/App.test.js`

Add integration test:

```javascript
// Add to existing App.test.js

test('displays overdue indicator for past-due incomplete todos', async () => {
  // Mock API to return todos with various dates
  const mockTodos = [
    { id: 1, title: 'Overdue Todo', dueDate: '2025-01-01', completed: false, createdAt: '2025-01-01T00:00:00Z' },
    { id: 2, title: 'Future Todo', dueDate: '2026-12-31', completed: false, createdAt: '2026-01-01T00:00:00Z' },
    { id: 3, title: 'Completed Overdue', dueDate: '2025-01-01', completed: true, createdAt: '2025-01-01T00:00:00Z' }
  ];

  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    })
  );

  render(<App />);

  // Wait for todos to load
  await screen.findByText('Overdue Todo');

  // Verify overdue todo has indicator
  const overdueCard = screen.getByText('Overdue Todo').closest('.todo-card');
  expect(overdueCard).toHaveClass('overdue');

  // Verify non-overdue todo does not have indicator
  const futureCard = screen.getByText('Future Todo').closest('.todo-card');
  expect(futureCard).not.toHaveClass('overdue');

  // Verify completed overdue todo does not have indicator
  const completedCard = screen.getByText('Completed Overdue').closest('.todo-card');
  expect(completedCard).not.toHaveClass('overdue');
});
```

#### 4.2 Run Integration Tests

```bash
npm test -- App.test.js

# Expected: All tests pass ✓
```

---

### Phase 5: Manual Testing

#### 5.1 Visual Verification

With dev servers running (http://localhost:3000):

1. **Create test todos**:
   - "Past Due Task" with due date = yesterday
   - "Due Today Task" with due date = today
   - "Future Task" with due date = tomorrow
   - "No Due Date Task" with no due date

2. **Verify overdue styling**:
   - ✓ "Past Due Task" shows red text + ⚠️ icon
   - ✓ Other todos show normal styling

3. **Toggle completion**:
   - Mark "Past Due Task" as complete
   - ✓ Red styling + icon should disappear

4. **Edit due date**:
   - Edit "Past Due Task", change due date to future
   - ✓ Red styling + icon should disappear

5. **Theme toggle**:
   - Switch between light/dark mode
   - ✓ Overdue color adapts to theme (dark red → light red)

#### 5.2 Accessibility Check

1. **Keyboard navigation**:
   - Tab through todos with overdue items
   - ✓ Overdue styling visible when focused

2. **Screen reader** (optional):
   - Use screen reader (e.g., NVDA, JAWS)
   - ✓ Warning icon announced as "Overdue warning"

3. **Color contrast**:
   - Use browser devtools to check contrast ratio
   - ✓ Red text meets WCAG AA (4.5:1 minimum)

---

## Performance Validation

### Run Performance Tests

Add performance logging to `TodoCard.js` (development only):

```javascript
// In TodoCard component
useEffect(() => {
  if (process.env.NODE_ENV === 'development') {
    performance.mark('overdue-check-start');
    
    const isOverdue = !todo.completed && isDateOverdue(todo.dueDate);
    
    performance.mark('overdue-check-end');
    performance.measure('overdue-check', 'overdue-check-start', 'overdue-check-end');
    
    const measure = performance.getEntriesByName('overdue-check')[0];
    if (measure && measure.duration > 1) {
      console.warn(`Overdue check took ${measure.duration}ms for todo ${todo.id}`);
    }
  }
}, [todo.completed, todo.dueDate]);
```

**Verify**:
- Check browser console
- ✓ No warnings (all checks <1ms)
- ✓ Re-render after status change <500ms

---

## Coverage Verification

### Run Coverage Report

```bash
npm test -- --coverage --watchAll=false

# Expected output:
# File                  | % Stmts | % Branch | % Funcs | % Lines
# ----------------------|---------|----------|---------|--------
# dateUtils.js          | 100     | 100      | 100     | 100
# TodoCard.js           | 90+     | 85+      | 90+     | 90+
```

**Acceptance criteria**: 80%+ coverage across all modified files

---

## Troubleshooting

### Tests Failing

**Issue**: `isDateOverdue is not defined`
- **Fix**: Verify import statement in TodoCard.js: `import { isDateOverdue } from '../utils/dateUtils';`

**Issue**: `Cannot find module '../utils/dateUtils'`
- **Fix**: Ensure file exists at `packages/frontend/src/utils/dateUtils.js`

### Styling Not Appearing

**Issue**: Overdue class applied but no red styling
- **Fix**: Verify theme.css changes saved and imported in index.js

**Issue**: Icon not displaying
- **Fix**: Verify Unicode emoji ⚠️ renders (use emoji picker to copy/paste)

### Performance Issues

**Issue**: Console warnings about slow overdue checks
- **Fix**: Profile with browser devtools, verify no N+1 date parsing

---

## Checklist Before PR

- [ ] All unit tests pass (`npm test -- dateUtils.test.js`)
- [ ] All component tests pass (`npm test -- TodoCard.test.js`)
- [ ] All integration tests pass (`npm test -- App.test.js`)
- [ ] Coverage ≥80% for all modified files
- [ ] Manual testing completed (all scenarios verified)
- [ ] Accessibility verified (keyboard, contrast, screen reader)
- [ ] Performance validated (no console warnings)
- [ ] No linting errors (`npm run lint` if configured)
- [ ] Theme toggle works in both light/dark modes
- [ ] Constitution principles followed (DRY, KISS, SOLID, test-first)

---

## Next Steps

After completing implementation and testing:

1. Commit changes with descriptive message:
   ```bash
   git add .
   git commit -m "feat: add overdue visual indicator for todos

   - Add date utility with isDateOverdue function
   - Update TodoCard to display red text + warning icon for overdue items
   - Add theme.css variables for overdue colors (light/dark mode)
   - Include unit, component, and integration tests
   - Verify WCAG AA contrast compliance
   
   Closes #001-overdue-todos"
   ```

2. Push feature branch:
   ```bash
   git push origin 001-overdue-todos
   ```

3. Open pull request with:
   - Link to feature spec
   - Screenshots of visual changes
   - Coverage report
   - Performance validation results

4. Request code review

---

## Additional Resources

- **Feature Spec**: `specs/001-overdue-todos/spec.md`
- **Data Model**: `specs/001-overdue-todos/data-model.md`
- **API Contracts**: `specs/001-overdue-todos/contracts/api-contracts.md`
- **Coding Guidelines**: `docs/coding-guidelines.md`
- **Testing Guidelines**: `docs/testing-guidelines.md`
- **UI Guidelines**: `docs/ui-guidelines.md`
