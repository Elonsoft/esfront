import { useEffect, useState } from 'react';

import { DARK_MODE_EVENT_NAME } from '@storybook-community/storybook-dark-mode';

import { addons } from 'storybook/preview-api';

const STORAGE_KEY = 'sb-addon-themes-3';

const getStoredDarkMode = () => {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}').current === 'dark';
  } catch {
    return false;
  }
};

export const useDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(getStoredDarkMode);

  useEffect(() => {
    const channel = addons.getChannel();

    channel.on(DARK_MODE_EVENT_NAME, setIsDarkMode);

    return () => channel.off(DARK_MODE_EVENT_NAME, setIsDarkMode);
  }, []);

  return isDarkMode;
};
