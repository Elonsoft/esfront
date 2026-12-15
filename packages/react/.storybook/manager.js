import { themeLight } from './themes.js';

import { addons } from 'storybook/manager-api';
import { defaultConfig } from 'storybook-addon-tag-badges/manager-helpers';

const baseStyle = {
  borderRadius: 2,
  fontSize: 9,
  fontWeight: 500,
  textTransform: 'uppercase',
};

const deprecatedStyle = {
  backgroundColor: 'var(--es-warning-300, #ee9225)',
  borderColor: 'transparent',
  color: 'var(--es-mono-b-500, #fff)',
  ...baseStyle,
};

const experimentalStyle = {
  backgroundColor: 'var(--es-success-300, #37c995)',
  borderColor: 'transparent',
  color: 'var(--es-mono-b-500, #fff)',
  ...baseStyle,
};

const tagBadges = defaultConfig.map((config) => {
  const display = {
    ...config.display,
    toolbar: false,
  };

  if (config.tags === 'deprecated') {
    return {
      ...config,
      badge: {
        ...config.badge,
        style: deprecatedStyle,
      },
      display,
    };
  }

  if (Array.isArray(config.tags) && config.tags.includes('experimental')) {
    return {
      ...config,
      badge: (params) => {
        const badge = config.badge(params);

        return params.tag === 'experimental' ? { ...badge, style: experimentalStyle } : badge;
      },
      display,
    };
  }

  return {
    ...config,
    display,
  };
});

addons.setConfig({
  theme: themeLight,
  tagBadges,
});
