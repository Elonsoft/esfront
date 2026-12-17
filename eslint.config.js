import config from '@esfront/eslint-config';
import storybook from 'eslint-plugin-storybook';

export default [
  ...config,
  ...storybook.configs['flat/recommended'],
  {
    rules: {
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^react'],
            ['^\\.\\./\\.\\./testing'],
            ['^.+\\.types$'],
            [
              '^(@testing-library|@storybook|@vitest|@date-io|@esfront/date-fns|@esfront/utils|date-fns|overlayscrollbars|vitest)',
            ],
            ['^clsx'],
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
          ],
        },
      ],
    },
  },
  {
    ignores: ['!.storybook/', 'node_modules/*', '**/lib/*', '**/storybook-static/*'],
  },
];
