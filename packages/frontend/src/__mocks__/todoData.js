/**
 * Test data fixtures for todo app
 * Used across unit and integration tests
 */

/**
 * Get a date string for testing (YYYY-MM-DD format)
 * @param {number} daysOffset - Number of days to offset from today (negative for past, positive for future)
 * @returns {string} ISO date string
 */
export function getTestDate(daysOffset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
}

/**
 * Mock todo items for testing
 */
export const mockTodos = {
  // Overdue todo (incomplete, past due date)
  overdueTodo: {
    id: 1,
    title: 'Overdue Task',
    dueDate: getTestDate(-5), // 5 days ago
    completed: false,
    createdAt: getTestDate(-10) + 'T00:00:00Z'
  },
  
  // Due today (should NOT be overdue)
  todayTodo: {
    id: 2,
    title: 'Due Today',
    dueDate: getTestDate(0), // Today
    completed: false,
    createdAt: getTestDate(-2) + 'T00:00:00Z'
  },
  
  // Future todo (should NOT be overdue)
  futureTodo: {
    id: 3,
    title: 'Future Task',
    dueDate: getTestDate(7), // 7 days from now
    completed: false,
    createdAt: getTestDate(-1) + 'T00:00:00Z'
  },
  
  // No due date (should NOT be overdue)
  noDueDateTodo: {
    id: 4,
    title: 'No Due Date',
    dueDate: null,
    completed: false,
    createdAt: getTestDate(-3) + 'T00:00:00Z'
  },
  
  // Completed overdue todo (should NOT show overdue indicator)
  completedOverdueTodo: {
    id: 5,
    title: 'Completed Past Due',
    dueDate: getTestDate(-10), // 10 days ago
    completed: true,
    createdAt: getTestDate(-15) + 'T00:00:00Z'
  },
  
  // Very old overdue todo (edge case)
  veryOldTodo: {
    id: 6,
    title: 'Very Old Task',
    dueDate: '2020-01-01',
    completed: false,
    createdAt: '2020-01-01T00:00:00Z'
  }
};

/**
 * Array of all mock todos for list testing
 */
export const mockTodoList = Object.values(mockTodos);

/**
 * Helper to create a custom todo for testing
 * @param {object} overrides - Properties to override
 * @returns {object} Todo object
 */
export function createMockTodo(overrides = {}) {
  return {
    id: Math.floor(Math.random() * 10000),
    title: 'Test Todo',
    dueDate: null,
    completed: false,
    createdAt: new Date().toISOString(),
    ...overrides
  };
}
