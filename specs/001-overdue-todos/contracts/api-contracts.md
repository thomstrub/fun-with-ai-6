# API Contracts: Overdue Todo Items Visual Indicator

**Feature**: 001-overdue-todos  
**Date**: 2026-01-29  
**Status**: No Changes Required

## Overview

This feature **does NOT require any API changes**. All existing backend endpoints remain unchanged. The overdue status is computed client-side from the existing todo response data.

## Unchanged Endpoints

### GET /api/todos

**Purpose**: Fetch all todos (existing endpoint)

**Request**:
```http
GET /api/todos HTTP/1.1
Host: localhost:5001
```

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "title": "Complete project proposal",
    "dueDate": "2025-01-15",
    "completed": 0,
    "createdAt": "2025-01-01T10:00:00Z"
  },
  {
    "id": 2,
    "title": "Review documentation",
    "dueDate": null,
    "completed": 0,
    "createdAt": "2025-01-02T14:30:00Z"
  },
  {
    "id": 3,
    "title": "Submit report",
    "dueDate": "2026-02-01",
    "completed": 1,
    "createdAt": "2025-01-03T09:15:00Z"
  }
]
```

**Notes**:
- Response data structure unchanged
- Client-side computes: `isOverdue = !completed && dueDate && (new Date(dueDate) < new Date())`
- For todo ID 1: `isOverdue = true` (past due, incomplete)
- For todo ID 2: `isOverdue = false` (no due date)
- For todo ID 3: `isOverdue = false` (completed, regardless of date)

---

### GET /api/todos/:id

**Purpose**: Fetch single todo by ID (existing endpoint)

**Request**:
```http
GET /api/todos/1 HTTP/1.1
Host: localhost:5001
```

**Response** (200 OK):
```json
{
  "id": 1,
  "title": "Complete project proposal",
  "dueDate": "2025-01-15",
  "completed": 0,
  "createdAt": "2025-01-01T10:00:00Z"
}
```

**Response** (404 Not Found):
```json
{
  "error": "Todo not found"
}
```

**Notes**:
- Response structure unchanged
- Client-side determines overdue status from response data

---

### POST /api/todos

**Purpose**: Create new todo (existing endpoint)

**Request**:
```http
POST /api/todos HTTP/1.1
Host: localhost:5001
Content-Type: application/json

{
  "title": "New task",
  "dueDate": "2026-03-15"
}
```

**Response** (201 Created):
```json
{
  "id": 4,
  "title": "New task",
  "dueDate": "2026-03-15",
  "completed": 0,
  "createdAt": "2026-01-29T12:00:00Z"
}
```

**Validation** (unchanged):
- Title: Required, non-empty, max 255 chars
- DueDate: Optional, must be valid ISO date (YYYY-MM-DD) if provided

**Response** (400 Bad Request):
```json
{
  "error": "Todo title is required"
}
```

**Notes**:
- No API changes to creation logic
- Client-side computes overdue status after receiving response

---

### PUT /api/todos/:id

**Purpose**: Update existing todo (existing endpoint)

**Request**:
```http
PUT /api/todos/1 HTTP/1.1
Host: localhost:5001
Content-Type: application/json

{
  "title": "Updated task title",
  "dueDate": "2026-04-20"
}
```

**Response** (200 OK):
```json
{
  "id": 1,
  "title": "Updated task title",
  "dueDate": "2026-04-20",
  "completed": 0,
  "createdAt": "2025-01-01T10:00:00Z"
}
```

**Validation** (unchanged):
- Title: Must be non-empty if provided, max 255 chars
- DueDate: Optional, must be valid ISO date if provided

**Response** (404 Not Found):
```json
{
  "error": "Todo not found"
}
```

**Notes**:
- No API changes to update logic
- Client-side recomputes overdue status immediately after successful update
- Changing dueDate from past to future will remove overdue indicator client-side

---

### PATCH /api/todos/:id/toggle

**Purpose**: Toggle todo completion status (existing endpoint)

**Request**:
```http
PATCH /api/todos/1/toggle HTTP/1.1
Host: localhost:5001
```

**Response** (200 OK):
```json
{
  "id": 1,
  "title": "Complete project proposal",
  "dueDate": "2025-01-15",
  "completed": 1,
  "createdAt": "2025-01-01T10:00:00Z"
}
```

**Response** (404 Not Found):
```json
{
  "error": "Todo not found"
}
```

**Notes**:
- No API changes to toggle logic
- Client-side recomputes overdue status immediately after successful toggle
- Marking as completed will remove overdue indicator regardless of dueDate

---

### DELETE /api/todos/:id

**Purpose**: Delete todo (existing endpoint)

**Request**:
```http
DELETE /api/todos/1 HTTP/1.1
Host: localhost:5001
```

**Response** (204 No Content):
```
(Empty response body)
```

**Response** (404 Not Found):
```json
{
  "error": "Todo not found"
}
```

**Notes**:
- No API changes to delete logic
- Overdue status becomes irrelevant (todo removed from UI)

---

## Data Contract

### Todo Object Schema

**Unchanged from existing implementation**:

```typescript
interface Todo {
  id: number;              // Primary key, auto-increment
  title: string;           // Required, max 255 chars
  dueDate: string | null;  // ISO date (YYYY-MM-DD) or null
  completed: number;       // 0 (false) or 1 (true) - SQLite boolean
  createdAt: string;       // ISO datetime (YYYY-MM-DDTHH:mm:ssZ)
}
```

### Client-Side Extension

**Frontend-only computed property** (not sent to/from backend):

```typescript
interface TodoWithOverdue extends Todo {
  isOverdue?: boolean;  // Computed: !completed && dueDate && (dueDate < today)
}
```

**Usage**:
```javascript
// Frontend computes after receiving API response
function enrichTodoWithOverdueStatus(todo) {
  if (todo.completed || !todo.dueDate) {
    return { ...todo, isOverdue: false };
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(todo.dueDate + 'T00:00:00');
  
  return { ...todo, isOverdue: dueDate < today };
}
```

---

## Error Handling

**No changes to existing error handling**:
- 400 Bad Request: Validation failures (title missing, invalid date format)
- 404 Not Found: Todo ID doesn't exist
- 500 Internal Server Error: Database errors

**Client-side error handling**:
- Invalid date parsing: Treat as null (not overdue)
- Missing dueDate field: Not overdue
- Missing completed field: Assume incomplete (false)

---

## Performance Characteristics

**Backend**: No performance impact (no code changes)

**Frontend**: Overdue computation per todo:
- **Time complexity**: O(1) per todo
- **Memory overhead**: Negligible (temporary Date objects)
- **Network impact**: Zero (no additional API calls)

---

## Backward Compatibility

**100% backward compatible**:
- No API version changes required
- No breaking changes to request/response formats
- Existing clients (if any) continue to work without modification
- New overdue logic is additive (frontend-only)

---

## Testing Contract

**Backend tests**: No changes required (all tests remain passing)

**Frontend API integration tests**: Verify overdue computation from API responses

```javascript
// Example test
test('computes overdue status from API response', async () => {
  // Mock API response with past due date
  const apiResponse = {
    id: 1,
    title: 'Test',
    dueDate: '2025-01-01',
    completed: 0,
    createdAt: '2025-01-01T00:00:00Z'
  };
  
  // Fetch and enrich with overdue status
  const enrichedTodo = enrichTodoWithOverdueStatus(apiResponse);
  
  // Assert overdue is computed correctly
  expect(enrichedTodo.isOverdue).toBe(true);
});
```

---

## Summary

**Zero API changes required for this feature**:
- ✅ All endpoints remain unchanged
- ✅ Request/response schemas unchanged
- ✅ Validation rules unchanged
- ✅ Error handling unchanged
- ✅ Backend logic untouched
- ✅ 100% backward compatible

The overdue status is a **pure client-side presentation enhancement** that leverages existing API data without requiring any backend modifications.
