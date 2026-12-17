// @vitest-environment node

import { renderToString } from 'react-dom/server';

import { describe, it } from 'vitest';

import { AudioPlayer } from './AudioPlayer';
import { AudioPlayerProvider } from './AudioPlayerProvider';

describe('AudioPlayer', () => {
  it('renders on the server without Audio', () => {
    renderToString(
      <AudioPlayerProvider>
        <AudioPlayer src="audio.mp3" />
      </AudioPlayerProvider>
    );
  });
});
