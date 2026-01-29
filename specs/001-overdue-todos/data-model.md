# Data Model: Overdue Todo Items Visual Indicator

**Feature**: 001-overdue-todos  
**Date**: 2026-01-29  
**Status**: Complete

## Overview

This feature adds visual indicators for overdue todos but does NOT modify the underlying data model. The "overdue" state is a **derived property** calculated client-side from existing todo attributes.

## Entity: Todo Item

### Attributes

| Attribute | Type | Constraints | Source | Notes |
|-----------|------|-------------|--------|-------|
| `id` | Integer | Primary key, auto-increment | Database | Unique identifier (existing) |
| `title` | String | Required, max 255 chars | Database | Todo description (existing) |
| `dueDate` | String (ISO Date) | Optional, format: YYYY-MM-DD | Database | Due date, date-only (existing) |
| `completed` | Boolean | Required, default: false | Database | Completion status (existing) |
| `createdAt` | String (ISO DateTime) | Auto-generated | Database | Creation timestamp (existing) |
| **`isOverdue`** | **Boolean** | **Derived, not stored** | **Computed client-side** | **True when incomplete AND dueDate < today (NEW - derived)** |

### Derived Property: isOverdue

**Calculation Logic**:
```javascript
isOverdue = !completed && (dueDate != null) && (dueDate < today)
```

**Truth Table**:

| completed | dueDate | dueDate < today | isOverdue |
|-----------|---------|-----------------|-----------|
| true | any | any | **false** (completed todos never overdue) |
| false | null | N/A | **false** (no due date set) |
| false | 2026-02-01 | false (future) | **false** |
| false | 2026-01-29 | false (today) | **false** |
| false | 2026-01-28 | true (past) | **true** ✅ |

### State Transitions

The overdue state transitions automatically based on changes to existing attributes:

```
[New Todo] → [Active] → [Overdue] → [Completed]
     ↓           ↓          ↓            ↓
  incomplete  incomplete  incomplete  completed
  no dueDate  future due  past due    (any date)
  isOverdue=false  isOverdue=false  isOverdue=true  isOverdue=false
```

**Transition Triggers**:
- **Active → Overdue**: Time passes, dueDate becomes < today
- **Overdue → Active**: User changes dueDate to future or today
- **Overdue → Completed**: User marks todo as complete
- **Any → Active**: User removes dueDate (sets to null)

### Validation Rules

**No changes to existing validation** - all validation rules remain as defined in backend TodoService:
- Title: Required, non-empty string, max 255 characters
- DueDate: Optional, must be valid ISO date format (YYYY-MM-DD) if provided
- Completed: Boolean, defaults to false

**New frontend validation** (visual only, no data changes):
- Overdue calculation must complete within 1 second of render (NFR-001)
- Overdue status updates must occur within 500ms of status change (NFR-002)

## Relationships

No relationships modified. Todo items remain independent entities with no foreign keys.

## Storage Schema

**No database schema changes required.** The existing SQLite schema in backend remains unchanged:

```sql
-- Existing schema (NO CHANGES)
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  dueDate TEXT,
  completed INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## Client-Side Data Flow

```
Backend API (/api/todos)
    ↓
Frontend TodoService (fetch todos)
    ↓
App.js (todos state)
    ↓
TodoCard component (receives todo prop)
    ↓
dateUtils.isDateOverdue(todo.dueDate) → Boolean
    ↓
Conditional rendering:
  - Apply .overdue CSS class
  - Render ⚠️ icon
  - Apply red/orange text color
```

## Data Integrity

**No data integrity concerns** - overdue is derived, never persisted:
- No database writes for overdue status
- No API calls to update overdue flag
- Recomputed on every render (always accurate)
- No cache invalidation needed
- No sync issues between client/server

## Performance Considerations

### Date Comparison Performance
- **O(1) complexity** - single boolean check per todo
- **Typical execution time**: <1ms per todo on modern browsers
- **Worst case scenario**: 100 todos = <100ms total (well under 1s target)

### Memory Footprint
- **No additional memory** - derived property not stored in state
- **Temporary Date objects** - created during comparison, garbage collected immediately
- **Impact**: Negligible (<1KB per render)

## Edge Cases

| Scenario | dueDate Value | completed | isOverdue | Visual Treatment |
|----------|---------------|-----------|-----------|------------------|
| No due date set | null | false | false | Normal styling |
| Due today | "2026-01-29" | false | false | Normal styling |
| Due tomorrow | "2026-01-30" | false | false | Normal styling |
| Due yesterday | "2026-01-28" | false | **true** | Overdue styling |
| Completed, past due | "2026-01-28" | true | false | Normal completed styling |
| Invalid date format | "invalid" | false | false | Normal styling (treated as null) |
| Very old due date | "2020-01-01" | false | **true** | Overdue styling |

## Testing Data Fixtures

**Mock Todos for Testing**:

```javascript
// Mock fixture for tests
export const mockTodos = {
  overdueTodo: {
    id: 1,
    title: 'Overdue Task',
    dueDate: '2025-01-01', // Past date
    completed: false,
    createdAt: '2025-01-01T00:00:00Z'
  },
  
  todayTodo: {
    id: 2,
    title: 'Due Today',
    dueDate: new Date().toISOString().split('T')[0], // Today
    completed: false,
    createdAt: '2026-01-29T00:00:00Z'
  },
  
  futureTodo: {
    id: 3,
    title: 'Future Task',
    dueDate: '2026-12-31', // Future date
    completed: false,
    createdAt: '2026-01-29T00:00:00Z'
  },
  
  noDueDateTodo: {
    id: 4,
    title: 'No Due Date',
    dueDate: null,
    completed: false,
    createdAt: '2026-01-29T00:00:00Z'
  },
  
  completedOverdueTodo: {
    id: 5,
    title: 'Completed Past Due',
    dueDate: '2025-01-01',
    completed: true, // Completed - should NOT show overdue
    createdAt: '2025-01-01T00:00:00Z'
  }
};
```

## Accessibility Considerations

While not strictly part of the data model, the overdue state must be conveyed accessibly:
- **Color alone insufficient**: Use color + icon for redundancy
- **Screen reader support**: Icon must have aria-label="Overdue warning"
- **Contrast requirements**: Colors must meet WCAG AA (4.5:1 for text, 3:1 for icon)
- **Semantic meaning**: Overdue state is a visual enhancement, not a data attribute

## Migration Strategy

**No migration required** - this is a pure client-side feature:
- No database schema changes
- No data migration scripts
- No API versioning needed
- No backward compatibility concerns
- Existing todos automatically get overdue calculation on render

## Summary

The overdue feature is a **presentation layer enhancement** with zero impact on the data layer. The `isOverdue` property is computed on-demand from existing todo attributes (`completed`, `dueDate`) using client-side date comparison. This approach:
- ✅ Requires no backend changes
- ✅ Requires no database migrations
- ✅ Maintains data integrity (no new state to sync)
- ✅ Performs efficiently (O(1) per todo)
- ✅ Scales well (negligible memory/CPU overhead)
- ✅ Simplifies testing (pure function, deterministic output)
