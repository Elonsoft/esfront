'use client';

import { cloneElement, isValidElement, MouseEventHandler, PointerEventHandler, ReactNode, useRef } from 'react';

import { ChipProps, ChipTypeMap } from './Chip.types';

import clsx from 'clsx';

import { useForkRef } from '../../hooks';
import { IconCloseLineW350 } from '../../icons';
import { useDefaultProps } from '../../theming';
import { OverridableComponent } from '../../types';
import { Button } from '../Button';
import { ButtonBase } from '../ButtonBase';
import { Tooltip } from '../Tooltip';

type ChipIconProps = {
  className?: string;
  onClick?: MouseEventHandler;
  onPointerDown?: PointerEventHandler;
};

function isDeleteKeyboardEvent(event: React.KeyboardEvent) {
  return event.key === 'Backspace' || event.key === 'Delete';
}

/**
 *
 * Chips are compact elements that represent an input, attribute, or action.
 */
export const Chip = (({ ref, ...inProps }: ChipProps) => {
  const {
    className,
    children,
    size = '100',
    variant = 'filled',
    disabled,
    selected,
    selectedColor = 'default',
    onDelete,
    startIcon: inStartIcon,
    endIcon: inEndIcon,
    iconDelete: inIconDelete,
    labelDelete,
    TooltipProps,
    clickable: inClickable,
    onKeyDown,
    onKeyUp,
    onClick,
    component: InComponent,
    focusableWhenDisabled = false,
    tabIndex,
    ...props
  } = useDefaultProps({
    props: inProps,
    name: 'ESChip',
  });

  const clickable = inClickable !== false && onClick ? true : inClickable;
  const Component = clickable ? ButtonBase : InComponent || 'div';

  const chipRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useForkRef(chipRef, ref);

  const disabledProp = disabled
    ? focusableWhenDisabled
      ? { 'aria-disabled': true }
      : clickable
        ? { disabled: true }
        : {}
    : {};

  const onStopRipple = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
  };

  const handleDeleteIconClick = (event: React.MouseEvent) => {
    event.stopPropagation();

    if (!disabled && onDelete) {
      onDelete();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // Ignore key press if aria-disabled is used
    if (focusableWhenDisabled && disabled && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
    }

    // Ignore events from children of `Chip`.
    if (event.currentTarget === event.target && isDeleteKeyboardEvent(event)) {
      // Will be handled in keyUp, otherwise some browsers
      // might init navigation
      event.preventDefault();
    }

    if (onKeyDown) {
      onKeyDown(event);
    }
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // Ignore events from children of `Chip`.
    if (event.currentTarget === event.target) {
      if (!disabled && onDelete && isDeleteKeyboardEvent(event)) {
        onDelete();
      } else if (event.key === 'Escape' && chipRef.current) {
        chipRef.current.blur();
      }
    }

    if (onKeyUp) {
      onKeyUp(event);
    }
  };

  const moreProps =
    Component === ButtonBase
      ? {
          component: InComponent || 'div',
        }
      : {};

  let deleteIcon = null;

  if (onDelete) {
    deleteIcon = (
      <Tooltip
        disableInteractive
        distance={2}
        enterDelay={300}
        enterNextDelay={300}
        title={labelDelete}
        {...TooltipProps}
      >
        <div className="es-chip__delete-icon-wrapper">
          {inIconDelete && isValidElement<ChipIconProps>(inIconDelete) ? (
            cloneElement(inIconDelete, {
              className: clsx(inIconDelete.props.className, 'es-chip__delete-icon'),
              onClick: handleDeleteIconClick,
              onPointerDown: onStopRipple,
            })
          ) : (
            <Button
              aria-disabled={disabled || undefined}
              className="es-chip__delete-icon"
              component="div"
              disabled={disabled}
              size="300"
              tabIndex={-1}
              onClick={handleDeleteIconClick}
              onPointerDown={onStopRipple}
            >
              <IconCloseLineW350 />
            </Button>
          )}
        </div>
      </Tooltip>
    );
  }

  let startIcon: ReactNode | null = null;

  if (inStartIcon && isValidElement<ChipIconProps>(inStartIcon)) {
    startIcon = cloneElement(inStartIcon, {
      className: clsx(inStartIcon.props.className, 'es-chip__start-icon'),
    });
  }

  let endIcon: ReactNode | null = null;

  if (inEndIcon && isValidElement<ChipIconProps>(inEndIcon)) {
    endIcon = cloneElement(inEndIcon, {
      className: clsx(inEndIcon.props.className, 'es-chip__end-icon'),
    });
  }

  return (
    <Component
      ref={handleRef}
      className={clsx(
        'es-chip',
        clickable && 'es-chip--clickable',
        disabled && 'es-chip--disabled',
        focusableWhenDisabled && 'es-chip--focusable-when-disabled',
        selected && 'es-chip--selected',
        selected && `es-chip--selected-color--${selectedColor}`,
        `es-chip--size--${size}`,
        `es-chip--variant--${variant}`,
        className
      )}
      {...disabledProp}
      tabIndex={!focusableWhenDisabled && disabled ? -1 : tabIndex}
      onClick={disabled ? undefined : onClick}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      {...moreProps}
      {...props}
    >
      {startIcon}
      <span className="es-chip__label body100">{children}</span>
      {endIcon}
      {deleteIcon}
    </Component>
  );
}) as OverridableComponent<ChipTypeMap>;
