'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { AudioPlayerProviderProps, AudioPlayerProviderVolumeStorage } from './AudioPlayerProvider.types';

import { AudioPlayerContext } from './AudioPlayer.context';

export class AudioPlayerProviderVolumeStorageLocal implements AudioPlayerProviderVolumeStorage {
  private key: string;

  constructor(key = 'ESAudioPlayerVolume') {
    this.key = key;
  }

  set = (value: string) => {
    try {
      localStorage.setItem(this.key, value);
    } catch {
      // The storage is not accessible, nothing to write.
    }
  };

  get = () => {
    try {
      return localStorage.getItem(this.key) || '';
    } catch {
      return '';
    }
  };
}

export class AudioPlayerProviderVolumeStorageMemory implements AudioPlayerProviderVolumeStorage {
  private volume = '100';

  set = (value: string) => {
    this.volume = value;
  };

  get = () => {
    return this.volume;
  };
}

const DEFAULT_VOLUME = 100;

const DEFAULT_VOLUME_STORAGE = new AudioPlayerProviderVolumeStorageLocal();

/**
 * The provider for the audio player volume storage.
 */
export const AudioPlayerProvider = ({ children, volumeStorage = DEFAULT_VOLUME_STORAGE }: AudioPlayerProviderProps) => {
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);

  useEffect(() => {
    const rawVolume = volumeStorage.get();
    const storedVolume = Number(rawVolume);

    if (rawVolume.trim() !== '' && Number.isFinite(storedVolume)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVolumeState(storedVolume);
    }
  }, [volumeStorage]);

  const setVolume = useCallback(
    (value: number) => {
      setVolumeState(value);
      volumeStorage.set(value.toString());
    },
    [volumeStorage, setVolumeState]
  );

  const value = useMemo(() => {
    return { volume, setVolume };
  }, [volume, setVolume]);

  return <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>;
};
