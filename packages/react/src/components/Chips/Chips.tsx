'use client';

import { Children, Fragment, RefAttributes, useRef, useState } from 'react';

import { ChipsProps } from './Chips.types';

import clsx from 'clsx';

import { useBoolean, useEnhancedEffect, useForkRef, useResizeObserver } from '../../hooks';
import { IconChevronDownLineW200, IconChevronUpLineW200 } from '../../icons';
import { useDefaultProps } from '../../theming';
import { Button } from '../Button';

/**
 * Lays out a collection of chips clamped to a number of lines, with a button that reveals the hidden ones.
 */
export const Chips = ({ ref: inRef, ...inProps }: ChipsProps & RefAttributes<HTMLDivElement>) => {
  const {
    children,

    className,
    style,

    maxLines: inMaxLines = 1,

    labelHide,
    labelShow,

    iconHide = <IconChevronUpLineW200 container containerSize="16px" />,
    iconShow = <IconChevronDownLineW200 container containerSize="16px" />,
  } = useDefaultProps({
    props: inProps,
    name: 'ESChips',
  });

  const ref = useRef<HTMLDivElement | null>(null);

  const [open, toggleOpen] = useBoolean(false);

  const [isCollapsed, setCollapsed] = useState(false);
  const [hiddenCount, setHiddenCount] = useState(0);

  const maxLines = inMaxLines < 1 ? 1 : inMaxLines;

  const onResize = () => {
    if (!ref.current) {
      return;
    }

    const chips = ref.current.querySelectorAll('.es-chip');
    chips.forEach((chip) => (chip as HTMLElement).style.removeProperty('display'));

    const containerWidth = ref.current.getBoundingClientRect().width;
    const columnGap = parseInt(window.getComputedStyle(ref.current).columnGap);

    const button = ref.current.querySelector('.es-chips__button') as HTMLButtonElement | null;

    if (!button) {
      return;
    }

    const buttonWidth = button.getBoundingClientRect().width;
    button.style.display = 'flex';

    const getChipLines = (reserveButton: boolean) => {
      const lines: number[] = [];

      let lineCount = 1;
      let totalWidth = 0;

      chips.forEach((chip, index) => {
        const chipWidth = chip.getBoundingClientRect().width;
        const reserve = reserveButton && index < chips.length - 1 && lineCount >= maxLines;

        if (totalWidth + chipWidth + (reserve ? columnGap + buttonWidth : 0) > containerWidth) {
          lineCount += 1;
          totalWidth = chipWidth + columnGap;

          if (
            reserveButton &&
            index < chips.length - 1 &&
            lineCount >= maxLines &&
            totalWidth + buttonWidth > containerWidth
          ) {
            lineCount += 1;
          }
        } else {
          totalWidth += chipWidth + columnGap;
        }

        lines.push(lineCount);
      });

      return lines;
    };

    const plainLines = getChipLines(false);
    const shouldCollapse = !open && (plainLines[plainLines.length - 1] ?? 1) > maxLines;

    if (shouldCollapse) {
      const collapsedLines = getChipLines(true);

      chips.forEach((chip, index) => {
        if (collapsedLines[index] > maxLines) {
          (chip as HTMLElement).style.display = 'none';
        }
      });

      setHiddenCount(collapsedLines.filter((line) => line > maxLines).length);
    } else {
      setHiddenCount(0);
    }

    setCollapsed(open || shouldCollapse);
    button.style.display = open || shouldCollapse ? 'flex' : 'none';
  };

  const rootRef = useForkRef(ref, inRef);

  useResizeObserver(ref, onResize);

  useEnhancedEffect(() => {
    onResize();
  }, [open]);

  const items = Children.toArray(children);

  const button = (
    <Button
      key={`${open}`}
      aria-label={open ? undefined : labelShow}
      className="es-chips__button"
      color="mono-a"
      endIcon={open ? iconHide : iconShow}
      size="300"
      style={{ display: isCollapsed ? 'flex' : 'none' }}
      onClick={toggleOpen}
    >
      {open ? labelHide : `+${hiddenCount}`}
    </Button>
  );

  return (
    <div ref={rootRef} className={clsx('es-chips', className)} style={style}>
      {items.map((child, i) => {
        const isLastChild = i === items.length - 1;

        if (isLastChild) {
          return (
            <div key={i} className="es-chips__wrapper">
              {child}
              {button}
            </div>
          );
        }

        return <Fragment key={i}>{child}</Fragment>;
      })}
    </div>
  );
};
