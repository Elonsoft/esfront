'use client';

import { Children, Fragment, RefAttributes, useRef, useState } from 'react';

import { ChipsProps } from './Chips.types';

import clsx from 'clsx';

import { useBoolean, useEnhancedEffect, useForkRef, useId, useMutationObserver, useResizeObserver } from '../../hooks';
import { IconChevronDownLineW200, IconChevronUpLineW200 } from '../../icons';
import { useDefaultProps } from '../../theming';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';

const MUTATION_OBSERVER_OPTIONS: MutationObserverInit = { childList: true, subtree: true, characterData: true };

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

    TooltipProps,
  } = useDefaultProps({
    props: inProps,
    name: 'ESChips',
  });

  const id = useId();

  const ref = useRef<HTMLDivElement | null>(null);

  const [open, toggleOpen] = useBoolean(false);

  const [isButtonVisible, setButtonVisible] = useState(false);
  const [hiddenCount, setHiddenCount] = useState(0);
  const [isTooltipOpen, setTooltipOpen] = useState(false);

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

    const previousDisplay = button.style.display;
    button.style.display = 'flex';
    const buttonWidth = button.getBoundingClientRect().width;
    button.style.display = previousDisplay;

    const getChipLines = (reserveButton: boolean) => {
      const lines: number[] = [];

      let lineCount = 1;
      let totalWidth = 0;

      chips.forEach((chip, index) => {
        const chipWidth = chip.getBoundingClientRect().width;
        const reserve = reserveButton && index < chips.length - 1 && lineCount >= maxLines;

        if (totalWidth > 0 && totalWidth + chipWidth + (reserve ? columnGap + buttonWidth : 0) > containerWidth) {
          lineCount += 1;
          totalWidth = chipWidth + columnGap;
        } else {
          totalWidth += chipWidth + columnGap;
        }

        if (
          reserveButton &&
          index < chips.length - 1 &&
          lineCount >= maxLines &&
          totalWidth + buttonWidth > containerWidth
        ) {
          lineCount += 1;
        }

        lines.push(lineCount);
      });

      return lines;
    };

    const plainLines = getChipLines(false);
    const fits = (plainLines[plainLines.length - 1] ?? 1) <= maxLines;

    if (open && fits) {
      toggleOpen(false);
    }

    const shouldCollapse = !open && !fits;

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

    setButtonVisible(!fits);
    button.style.display = fits ? 'none' : 'flex';
  };

  const rootRef = useForkRef(ref, inRef);

  useResizeObserver(ref, onResize);
  useMutationObserver(ref, onResize, MUTATION_OBSERVER_OPTIONS);

  useEnhancedEffect(() => {
    onResize();
  }, [open, maxLines]);

  const onTooltipOpen = () => {
    if (!open) {
      setTooltipOpen(true);
    }
  };

  const onTooltipClose = () => {
    setTooltipOpen(false);
  };

  const onClickToggle = () => {
    onTooltipClose();
    toggleOpen();
  };

  const items = Children.toArray(children);

  const button = (
    <Tooltip
      disableInteractive
      TransitionProps={{ timeout: { enter: 225, exit: 0 } }}
      distance={2}
      open={isTooltipOpen && !open}
      title={labelShow}
      onClose={onTooltipClose}
      onOpen={onTooltipOpen}
      {...TooltipProps}
    >
      <Button
        key={`${open}`}
        aria-controls={id}
        aria-expanded={open}
        aria-label={open ? labelHide : labelShow}
        className="es-chips__button"
        color="mono-a"
        endIcon={open ? iconHide : iconShow}
        size="300"
        style={{ display: isButtonVisible ? 'flex' : 'none' }}
        onClick={onClickToggle}
      >
        {open ? labelHide : `+${hiddenCount}`}
      </Button>
    </Tooltip>
  );

  return (
    <div ref={rootRef} className={clsx('es-chips', className)} id={id} style={style}>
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
