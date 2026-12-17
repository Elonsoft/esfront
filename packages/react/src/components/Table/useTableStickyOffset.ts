'use client';

import { RefObject, useEffect } from 'react';

const getPin = (className: string | null) => {
  if (className?.includes('es-table-cell--pin--left')) {
    return 'left';
  }

  if (className?.includes('es-table-cell--pin--right')) {
    return 'right';
  }

  return null;
};

const getStickyOffset = (element: HTMLElement | null, pin: 'left' | 'right') => {
  let width = 0;

  if (element) {
    if (pin === 'left') {
      let sibling = element.previousElementSibling;

      while (sibling) {
        if (sibling.classList.contains('es-table-cell--pin--left')) {
          width += sibling.clientWidth;
        }

        sibling = sibling.previousElementSibling;
      }
    }

    if (pin === 'right') {
      let sibling = element.nextElementSibling;

      while (sibling) {
        if (sibling.classList.contains('es-table-cell--pin--right')) {
          width += sibling.clientWidth;
        }

        sibling = sibling.nextElementSibling;
      }
    }
  }

  return `${width}px`;
};

/**
 * @internal
 * The hook that sets left and right offsets for sticky (pinned) cells.
 */
export const useTableStickyOffset = (ref: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    if (ref.current) {
      const updateOffsets = () => {
        if (ref.current) {
          ref.current.querySelectorAll('.es-table-cell--pin--left').forEach((cell) => {
            (cell as HTMLElement).style.left = getStickyOffset(cell as HTMLElement, 'left');
          });

          ref.current.querySelectorAll('.es-table-cell--pin--right').forEach((cell) => {
            (cell as HTMLElement).style.right = getStickyOffset(cell as HTMLElement, 'right');
          });
        }
      };

      const resizeObserver = new ResizeObserver(updateOffsets);

      const observe = () => {
        if (ref.current) {
          ref.current.querySelectorAll('.es-table-cell--pin--left, .es-table-cell--pin--right').forEach((element) => {
            resizeObserver.observe(element);
          });
        }
      };

      const mutationObserver = new MutationObserver((mutations) => {
        const hasRelevantMutation = mutations.some((mutation) => {
          if (mutation.type === 'childList') {
            return true;
          }

          if (!(mutation.target instanceof HTMLElement) || !mutation.target.classList.contains('es-table-cell')) {
            return false;
          }

          return getPin(mutation.oldValue) !== getPin(mutation.target.className);
        });

        if (!hasRelevantMutation) {
          return;
        }

        resizeObserver.disconnect();

        if (ref.current) {
          ref.current.querySelectorAll('.es-table-cell').forEach((element) => {
            (element as HTMLElement).style.removeProperty('left');
            (element as HTMLElement).style.removeProperty('right');
          });

          observe();
          updateOffsets();
        }
      });

      mutationObserver.observe(ref.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class'],
        attributeOldValue: true,
      });

      observe();
      updateOffsets();

      return () => {
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }
  }, []);
};
