'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

import { SidenavProps } from './Sidenav.types';

import clsx from 'clsx';

import { SidenavContext } from './Sidenav.context';

import { useLatest, useMenuAim, useWindowEventListener } from '../../hooks';
import { useDefaultProps } from '../../theming';

/**
 * The Sidenav component is a fixed-position toggleable slide out box.
 */
export const Sidenav = ({ ref, ...inProps }: SidenavProps & React.RefAttributes<HTMLDivElement>) => {
  const { className, style, children, open, disableEscapeKeyDown, disableItemHover, onClose } = useDefaultProps({
    props: inProps,
    name: 'ESSidenav',
  });

  const [hover, setHover] = useState(false);
  const [itemId, setItemId] = useState<string | null>(null);
  const [isMouseDown, setMouseDown] = useState(false);

  const root = useRef<HTMLDivElement | null>(null);
  const sidenavRef = useRef<HTMLDivElement | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onCloseLatest = useLatest(() => {
    if (onClose) {
      onClose();
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !!onClose) {
        onCloseLatest.current();
      }
    };

    if (open && onClose && !disableEscapeKeyDown) {
      document.addEventListener('keydown', onKeyDown);
    }

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, disableEscapeKeyDown, !!onClose, onCloseLatest]);

  useEffect(() => {
    return () => {
      if (timeout.current) {
        clearTimeout(timeout.current);
      }
    };
  }, []);

  const onHoverItem = (id?: string) => {
    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    timeout.current = setTimeout(() => {
      if (id) {
        setItemId(id);

        if (!open) {
          setHover(true);
        }
      }
    }, 90);
  };

  const onMouseLeaveSidenav = () => {
    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    const activeItem = document.activeElement;
    const isContainsActiveItems = sidenavRef.current?.contains(activeItem);

    if (!isContainsActiveItems || activeItem?.tagName !== 'INPUT') {
      if (!isMouseDown) {
        setHover(false);
      }
    }
  };

  const activate = (target: HTMLElement) => {
    if (open && disableItemHover) {
      return;
    }

    const item = target.closest('.es-sidenav-item__wrapper') as HTMLElement | null;

    if (item && item.dataset.id) {
      onHoverItem(item.dataset.id);
    } else if (
      target.className.toString().includes('es-sidebar-menu') ||
      target.className.toString().includes('es-sidebar__content')
    ) {
      onHoverItem();
    } else {
      onMouseLeaveSidenav();

      if (timeout.current) {
        clearTimeout(timeout.current);
      }
    }
  };

  const onCloseSidenav = () => {
    onClose?.();
    setHover(false);
    setMouseDown(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (root.current && event.key === 'ArrowLeft') {
      const element = root.current.querySelector(`.es-sidenav-item[data-id="${itemId}"]`) as HTMLElement | null;

      if (element) {
        element.focus();
      }
    }
  };

  useWindowEventListener('resize', () => open && onClose && onClose());

  const { onMouseMove, onMouseOver, onMouseLeave } = useMenuAim(root, 'right', hover, activate);

  const value = useMemo(() => {
    return {
      open,
      hover,
      setHover,
      setItemId,
      itemId,
      disableItemHover,
      onClose: () => onCloseLatest.current(),
    };
  }, [open, hover, setHover, setItemId, itemId, disableItemHover, onCloseLatest]);

  return (
    <SidenavContext.Provider value={value}>
      <div ref={ref} className={clsx('es-sidenav', className)} style={style}>
        <div className="es-sidenav__container" onMouseLeave={onMouseLeaveSidenav}>
          {React.Children.map(children as React.ReactElement<any>[], (child, idx: number) => {
            if (idx) {
              return (
                // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- ArrowLeft moves focus to the rail, the drawer itself is not interactive
                <div
                  ref={sidenavRef}
                  className={clsx(
                    'es-sidenav__drawer',
                    open && 'es-sidenav__drawer--open',
                    hover && 'es-sidenav__drawer--hover'
                  )}
                  onKeyDown={onKeyDown}
                  onMouseDown={() => setMouseDown(true)}
                  onMouseUp={() => setMouseDown(false)}
                >
                  {React.cloneElement(child, { open: open || hover, hover })}
                </div>
              );
            }

            return (
              <div
                ref={root}
                className="es-sidenav__rail"
                onMouseLeave={onMouseLeave}
                onMouseMove={onMouseMove}
                // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events -- hover intent is a pointer-only enhancement
                onMouseOver={onMouseOver}
              >
                {child}
              </div>
            );
          })}
        </div>
        {!open && hover && (
          <div
            aria-hidden="true"
            className={clsx(
              'es-sidenav__overlay',
              open && 'es-sidenav__overlay--open',
              hover && 'es-sidenav__overlay--hover'
            )}
            onClick={onCloseSidenav}
          />
        )}
      </div>
    </SidenavContext.Provider>
  );
};
