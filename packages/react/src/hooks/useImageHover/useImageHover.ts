'use client';

import { useState } from 'react';

import { useEvent } from '../useEvent';

export type UseImageHoverOptions = {
  /** Index to show when the pointer leaves. Defaults to 0. */
  reset?: number;
};

export type UseImageHoverResult<T extends Element = HTMLElement> = {
  /** The index of the image to show. */
  index: number;
  /** The mouse move handler for the preview container. */
  onMouseMove: (event: React.MouseEvent<T>) => void;
  /** The mouse leave handler for the preview container. */
  onMouseLeave: (event: React.MouseEvent<T>) => void;
};

const normalizeCount = (count: number) => Math.max(0, Math.floor(count));

const clampIndex = (index: number, count: number) => {
  if (count <= 0) {
    return 0;
  }

  return Math.min(Math.max(Math.trunc(index), 0), count - 1);
};

/**
 * The hook that maps the horizontal pointer position over a container to an image index. Useful for cards that preview
 * several images by scrubbing through them on hover.
 * @param count The number of images.
 * @param options The options object.
 * @param [options.reset] The index to show when the pointer leaves. Defaults to 0.
 * @returns The current `index` and the `onMouseMove` and `onMouseLeave` handlers for the container.
 */
export const useImageHover = <T extends Element = HTMLElement>(
  count: number,
  options?: UseImageHoverOptions
): UseImageHoverResult<T> => {
  const { reset = 0 } = options || {};

  const [index, setIndex] = useState(0);

  const normalizedCount = normalizeCount(count);
  const resetIndex = clampIndex(reset, normalizedCount);

  const onMouseMove = useEvent((event: React.MouseEvent<T>) => {
    if (normalizedCount <= 1) {
      setIndex(0);
      return;
    }

    const { left, width } = event.currentTarget.getBoundingClientRect();
    const offset = event.clientX - left;

    if (width <= 0 || offset < 0 || offset > width) {
      return;
    }

    setIndex(Math.min(Math.floor((offset / width) * normalizedCount), normalizedCount - 1));
  });

  const onMouseLeave = useEvent(() => {
    setIndex(resetIndex);
  });

  return { index: clampIndex(index, normalizedCount), onMouseMove, onMouseLeave };
};
