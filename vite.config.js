import { defineConfig } from 'vite';

/**
 * Vite config for an app that could have been a single HTML file.
 * But here we are. Over-engineering is a lifestyle, not a choice.
 */
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.js'],
      exclude: ['src/main.js', 'src/confetti.js'],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
