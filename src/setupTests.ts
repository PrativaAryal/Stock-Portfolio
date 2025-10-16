import '@testing-library/jest-dom';

// Add this to ensure happy-dom is loaded
import { beforeAll } from 'vitest';

beforeAll(() => {
  // Ensure document exists
  if (typeof document === 'undefined') {
    throw new Error('DOM environment not available');
  }
});