'use client';

import { useCallback } from 'react';

export type UseScrollToErrorOptions = {
  /**
   * The element or document to search.
   * @default document
   */
  container?: HTMLElement | Document | null;
  /** The selector for invalid controls. Defaults to the error states of the form primitives and `[aria-invalid]`. */
  selector?: string;

  /**
   * The scrolling behavior. `instant` is used instead when reduced motion is requested.
   * @default 'smooth'
   */
  behavior?: ScrollBehavior;
  /**
   * The vertical alignment of the scrolled element.
   * @default 'center'
   */
  block?: ScrollLogicalPosition;
};

export type ScrollToError = () => boolean;

const DEFAULT_SELECTOR = [
  '.es-form-field--error',
  '.es-checkbox--error',
  '.es-radio--error',
  '.es-dropzone__dropzone--error',
  '[aria-invalid]:not([aria-invalid="false"])',
].join(',');

const SCROLL_TARGET_SELECTOR = '.es-form-field, .es-dropzone';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The hook that returns a callback scrolling the first invalid form control into view.
 * @param options The options object.
 * @param [options.container] The element or document to search. Defaults to `document`.
 * @param [options.selector] The selector for invalid controls.
 * @param [options.behavior] The scrolling behavior.
 * @param [options.block] The vertical alignment of the scrolled element.
 * @returns The callback that scrolls the first invalid control into view and returns whether one was found.
 */
export const useScrollToError = (options?: UseScrollToErrorOptions): ScrollToError => {
  const { container, selector = DEFAULT_SELECTOR, behavior = 'smooth', block = 'center' } = options || {};

  return useCallback(() => {
    if (typeof document === 'undefined') {
      return false;
    }

    const control = (container ?? document).querySelector(selector);

    if (!control) {
      return false;
    }

    const scrollTarget = control.closest(SCROLL_TARGET_SELECTOR) ?? control;

    scrollTarget.scrollIntoView({
      behavior: prefersReducedMotion() ? 'instant' : behavior,
      block,
    });

    return true;
  }, [block, behavior, container, selector]);
};
