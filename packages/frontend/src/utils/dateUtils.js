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

/**
 * Formats a date string for display
 * @param {string} dateString - ISO date string (YYYY-MM-DD)
 * @returns {string} Formatted date string
 */
export function formatDate(dateString) {
  if (!dateString) {
    return '';
  }

  try {
    const date = new Date(dateString + 'T00:00:00');
    if (isNaN(date.getTime())) {
      return dateString;
    }

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
}
