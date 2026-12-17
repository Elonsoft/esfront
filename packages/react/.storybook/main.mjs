import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'path';
import remarkGfm from 'remark-gfm';

const require = createRequire(import.meta.url);

const __dirname = dirname(fileURLToPath(import.meta.url));

const getAbsolutePath = (value) => dirname(require.resolve(join(value, 'package.json')));

export default {
  stories: [
    '../src/documentation/**/*.mdx',
    '../src/hooks/**/!(*.api).mdx',
    '../src/documentation/**/*.stories.tsx',
    '../src/hooks/**/*.stories.tsx',
    '../src/theming/**/*.stories.tsx',
    {
      directory: '../src/components',
      files: '**/*.stories.tsx',
      titlePrefix: 'Components',
    },
  ],

  staticDirs: ['./assets'],

  addons: [
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook-community/storybook-dark-mode'),
    getAbsolutePath('storybook-addon-tag-badges'),
  ],

  async viteFinal(config) {
    const { mergeConfig } = await import('vite');

    return mergeConfig(config, {
      plugins: [],
      resolve: {
        alias: {
          '~storybook': __dirname,
          '@esfront/theme': resolve(__dirname, '../../theme/lib'),
          '@esfront/utils': resolve(__dirname, '../../utils/src'),
        },
      },
    });
  },

  core: {
    disableTelemetry: true,
  },

  storySorts: [
    {
      order: [
        'Getting Started',
        ['Installation', 'Usage', 'Theming', 'Localization', 'Icons', 'Scrollbars'],
        'Discover More',
        'Components',
        'Hooks',
        'Overrides',
      ],
    },
  ],

  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },

  features: {
    backgrounds: false,
    sidebarOnboardingChecklist: false,
  },
};
