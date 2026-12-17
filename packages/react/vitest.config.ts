import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const themePath = path.resolve(dirname, '../theme/lib');

export default defineConfig({
  optimizeDeps: {
    include: [
      '@date-io/date-fns',
      '@storybook-community/storybook-dark-mode',
      'date-fns/locale',
      'libphonenumber-js/max/metadata',
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-dev-runtime',
      'react/jsx-runtime',
      'storybook/theming',
    ],
  },
  resolve: {
    alias: {
      '@esfront/theme': themePath,
      '@esfront/utils': path.resolve(dirname, '../utils/src'),
    },
  },
  test: {
    maxWorkers: process.env.CI ? 2 : 4,
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['src/**/*.test.{ts,tsx}'],
          setupFiles: ['./src/testing/vitest.setup.ts'],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
            initialGlobals: { locale: 'en' },
          }),
        ],
        test: {
          name: 'storybook',
          isolate: false,
          server: {
            deps: {
              // Keeps the hoisted addon setup file inside the Vitest module graph in this npm workspace.
              inline: ['@storybook/addon-vitest'],
            },
          },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({
              launchOptions: {
                args: ['--disable-dev-shm-usage'],
              },
            }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
