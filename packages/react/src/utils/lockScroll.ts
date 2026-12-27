import { getScrollbarSize } from './getScrollbarSize';
import { ownerDocument } from './ownerDocument';
import { ownerWindow } from './ownerWindow';

const isOverflowing = (element: Element) => {
  const doc = ownerDocument(element);

  if (doc.body === element) {
    return ownerWindow(element).innerWidth > doc.documentElement.clientWidth;
  }

  return element.scrollHeight > element.clientHeight;
};

const getPaddingRight = (element: Element) => {
  return parseFloat(ownerWindow(element).getComputedStyle(element).paddingRight) || 0;
};

interface ScrollLock {
  count: number;
  restore: () => void;
}

const scrollLocks = new WeakMap<HTMLElement, ScrollLock>();

const createRelease = (target: HTMLElement, lock: ScrollLock) => {
  let released = false;

  return () => {
    if (released) {
      return;
    }

    released = true;
    lock.count -= 1;

    if (lock.count === 0) {
      scrollLocks.delete(target);
      lock.restore();
    }
  };
};

const getScrollContainer = (container: HTMLElement): HTMLElement => {
  if (container.parentNode instanceof DocumentFragment) {
    return ownerDocument(container).body;
  }

  // Support html overflow-y: auto for scroll stability between pages
  // https://css-tricks.com/snippets/css/force-vertical-scrollbar/
  const parent = container.parentElement;
  const containerWindow = ownerWindow(container);

  return parent?.nodeName === 'HTML' && containerWindow.getComputedStyle(parent).overflowY === 'scroll'
    ? parent
    : container;
};

/**
 * Prevents the container from scrolling and compensates the width of the scrollbar that disappears.
 *
 * Elements marked with the `.es-fixed` class are compensated as well, which keeps position fixed
 * elements from shifting.
 *
 * @returns A function restoring the styles that have been changed.
 */
export const lockScroll = (container: HTMLElement): (() => void) => {
  const scrollContainer = getScrollContainer(container);
  const existingLock = scrollLocks.get(scrollContainer);

  if (existingLock) {
    existingLock.count += 1;
    return createRelease(scrollContainer, existingLock);
  }

  const restoreStyle: Array<{ value: string; property: string; el: HTMLElement | SVGElement }> = [];

  if (isOverflowing(container)) {
    // Compute the size before applying overflow hidden to avoid any scroll jumps.
    const scrollbarSize = getScrollbarSize(ownerWindow(container));

    restoreStyle.push({
      value: container.style.paddingRight,
      property: 'padding-right',
      el: container,
    });

    // Use computed style, here to get the real padding to add our scrollbar width.
    container.style.paddingRight = `${getPaddingRight(container) + scrollbarSize}px`;

    const fixedElements = ownerDocument(container).querySelectorAll('.es-fixed');

    [].forEach.call(fixedElements, (element: HTMLElement | SVGElement) => {
      restoreStyle.push({
        value: element.style.paddingRight,
        property: 'padding-right',
        el: element,
      });

      element.style.paddingRight = `${getPaddingRight(element) + scrollbarSize}px`;
    });
  }

  // Block the scroll even if no scrollbar is visible to account for mobile keyboard screen size shrink.
  restoreStyle.push(
    {
      value: scrollContainer.style.overflow,
      property: 'overflow',
      el: scrollContainer,
    },
    {
      value: scrollContainer.style.overflowX,
      property: 'overflow-x',
      el: scrollContainer,
    },
    {
      value: scrollContainer.style.overflowY,
      property: 'overflow-y',
      el: scrollContainer,
    }
  );

  scrollContainer.style.overflow = 'hidden';

  const lock: ScrollLock = {
    count: 1,
    restore: () => {
      restoreStyle.forEach(({ value, el, property }) => {
        if (value) {
          el.style.setProperty(property, value);
        } else {
          el.style.removeProperty(property);
        }
      });
    },
  };

  scrollLocks.set(scrollContainer, lock);

  return createRelease(scrollContainer, lock);
};
