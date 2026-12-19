'use client';

import { useRef } from 'react';

import { ButtonBaseProps, ButtonBaseTypeMap } from './ButtonBase.types';

import clsx from 'clsx';

import { useForkRef } from '../../hooks';
import { useDefaultProps } from '../../theming';
import { OverridableComponent } from '../../types';
import { TouchRipple, useTouchRipple } from '../TouchRipple';

const FORM_ELEMENTS = ['button', 'fieldset', 'input', 'optgroup', 'option', 'select', 'textarea'];

const FLOW_CONTENT_ELEMENTS = [
  'address',
  'article',
  'aside',
  'blockquote',
  'dd',
  'div',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'header',
  'li',
  'main',
  'nav',
  'section',
  'td',
  'th',
];

/**
 * The Button allows users to take actions, and make choices, with a single tap.
 */
export const ButtonBase = (({ ref, ...inProps }: ButtonBaseProps) => {
  const {
    component: Component = 'button',
    children,
    className,
    disabled,
    disableTouchRipple,
    type = Component === 'button' ? 'button' : undefined,
    onClick,
    onContextMenu,
    onPointerCancel,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
    TouchRippleProps,
    ...props
  } = useDefaultProps({
    props: inProps,
    name: 'ESButtonBase',
  });

  const Wrapper = typeof Component === 'string' && FLOW_CONTENT_ELEMENTS.includes(Component) ? 'div' : 'span';
  const isDisabledSupported = typeof Component !== 'string' || FORM_ELEMENTS.includes(Component);

  const buttonRef = useRef<HTMLButtonElement | HTMLLinkElement | null>(null);
  const handleRef = useForkRef(ref, buttonRef);
  const spaceKeyDownCancelled = useRef(false);

  const isNonNativeButton = () => {
    const button = buttonRef.current;

    if (!button) {
      return false;
    }

    return Component && Component !== 'button' && !(button.tagName === 'A' && (button as HTMLLinkElement).href);
  };

  const isActivationTarget = (event: React.KeyboardEvent<HTMLButtonElement>) =>
    event.target === event.currentTarget &&
    isNonNativeButton() &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey;

  const activate = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    event.preventDefault();

    if (onClick) {
      onClick(event as never);
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLButtonElement>) => {
    spaceKeyDownCancelled.current = true;

    if (onBlur) {
      onBlur(event);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (onKeyDown) {
      onKeyDown(event);
    }

    if (event.key === ' ') {
      const canActivate = isActivationTarget(event);
      spaceKeyDownCancelled.current = !canActivate || event.defaultPrevented;

      if (canActivate && !event.defaultPrevented) {
        event.preventDefault();
      }

      return;
    }

    if (event.key === 'Enter' && isActivationTarget(event) && !disabled && !event.defaultPrevented) {
      activate(event);
    }
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (onKeyUp) {
      onKeyUp(event);
    }

    if (event.key === ' ') {
      const cancelled = spaceKeyDownCancelled.current || event.defaultPrevented;
      spaceKeyDownCancelled.current = false;

      if (isActivationTarget(event) && !disabled && !cancelled) {
        activate(event);
      }
    }
  };

  const {
    ref: touchRippleRef,
    pressed,
    bind,
  } = useTouchRipple({
    ...TouchRippleProps,
    disabled: disabled || disableTouchRipple,
    onClick,
    onContextMenu,
    onPointerCancel,
    onPointerDown,
    onPointerUp,
    onPointerLeave,
    onKeyDown: handleKeyDown,
  });

  return (
    <Component
      ref={handleRef}
      className={clsx(
        className,
        'es-button-base',
        disabled && 'es-button-base--disabled',
        disableTouchRipple && 'es-button-base--disable-touch-ripple',
        pressed && 'es-button-base--pressed'
      )}
      disabled={isDisabledSupported ? disabled : undefined}
      type={type}
      {...props}
      {...bind}
      onBlur={handleBlur}
      onKeyUp={handleKeyUp}
    >
      <Wrapper className="es-button-base__wrapper">{children}</Wrapper>
      <TouchRipple ref={touchRippleRef} />
    </Component>
  );
}) as OverridableComponent<ButtonBaseTypeMap>;
