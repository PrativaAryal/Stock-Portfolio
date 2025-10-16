// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,                   // allows using test(), expect() without imports
    environment: 'happy-dom',        // simulates browser DOM for React tests
    setupFiles: './src/setupTests.ts', // path to your setupTests.ts
    include: ['src/**/*.{test,spec}.{ts,tsx}'], // test file patterns
    coverage: {
      reporter: ['text', 'lcov'],    // optional: coverage reports
    },
  },
});
