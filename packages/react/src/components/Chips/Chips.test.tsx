import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Chips } from './Chips';

import { Chip } from '../Chip';

const CHIP_WIDTH = 90;
const BUTTON_WIDTH = 50;
const CONTAINER_WIDTH = 300;

const rect = (width: number) =>
  ({
    width,
    height: 0,
    top: 0,
    right: width,
    bottom: 0,
    left: 0,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  }) as DOMRect;

describe('Chips', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('collapses chips into the allowed number of lines', async () => {
    const getComputedStyle = window.getComputedStyle.bind(window);

    vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element, pseudoElement?: string | null) => {
      if (element.classList.contains('es-chips')) {
        return { columnGap: '0px' } as unknown as CSSStyleDeclaration;
      }

      return getComputedStyle(element, pseudoElement);
    });

    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains('es-chips')) {
        return rect(CONTAINER_WIDTH);
      }

      if (this.classList.contains('es-chip')) {
        return rect(CHIP_WIDTH);
      }

      if (this.classList.contains('es-chips__button') && this.style.display !== 'none') {
        return rect(BUTTON_WIDTH);
      }

      return rect(0);
    });

    const { container, rerender } = render(
      <Chips maxLines={1}>
        {[1, 2, 3, 4].map((chip) => (
          <Chip key={chip}>{chip}</Chip>
        ))}
      </Chips>
    );

    {
      const chips = container.querySelectorAll<HTMLElement>('.es-chip');

      expect(container.querySelector('.es-chips__button')?.textContent).toBe('+2');
      expect(chips[1].style.display).not.toBe('none');
      expect(chips[2].style.display).toBe('none');
    }

    rerender(
      <Chips maxLines={1}>
        <Chip>1</Chip>
      </Chips>
    );

    await waitFor(() => {
      const chips = container.querySelectorAll<HTMLElement>('.es-chip');

      expect(chips).toHaveLength(1);
      expect(chips[0].style.display).not.toBe('none');
      expect(container.querySelector<HTMLElement>('.es-chips__button')?.style.display).toBe('none');
    });
  });
});
