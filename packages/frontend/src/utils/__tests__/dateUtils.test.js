/**
 * Unit tests for date utility functions
 * @jest-environment jsdom
 */

import { isDateOverdue } from '../dateUtils';
import { getTestDate } from '../../__mocks__/todoData';

describe('dateUtils', () => {
  describe('isDateOverdue', () => {
    test('returns true for past date', () => {
      const pastDate = getTestDate(-1); // Yesterday
      expect(isDateOverdue(pastDate)).toBe(true);
    });

    test('returns true for date many days in the past', () => {
      const oldDate = getTestDate(-30); // 30 days ago
      expect(isDateOverdue(oldDate)).toBe(true);
    });

    test('returns false for today', () => {
      const today = getTestDate(0); // Today
      expect(isDateOverdue(today)).toBe(false);
    });

    test('returns false for future date', () => {
      const tomorrow = getTestDate(1); // Tomorrow
      expect(isDateOverdue(tomorrow)).toBe(false);
    });

    test('returns false for date many days in the future', () => {
      const futureDate = getTestDate(30); // 30 days from now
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

    test('returns false for whitespace string', () => {
      expect(isDateOverdue('   ')).toBe(false);
    });

    test('returns false for invalid date string', () => {
      expect(isDateOverdue('invalid-date')).toBe(false);
    });

    test('returns false for malformed date string', () => {
      expect(isDateOverdue('2026-13-45')).toBe(false);
    });

    test('returns true for very old date', () => {
      expect(isDateOverdue('2020-01-01')).toBe(true);
    });
  });
});
