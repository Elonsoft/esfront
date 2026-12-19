'use client';

import { Children, cloneElement, CSSProperties, Fragment, isValidElement, useRef, useState } from 'react';

import { BreadcrumbsProps } from './Breadcrumbs.types';

import clsx from 'clsx';

import { Breadcrumb } from './Breadcrumb/Breadcrumb';

import { useEnhancedEffect, useMutationObserver, useResizeObserver } from '../../hooks';
import { IconDotsHorizontal2LineW300 } from '../../icons';
import { useDefaultProps } from '../../theming';
import { Menu } from '../Menu';
import { MenuItem } from '../MenuItem';
import { TooltipEllipsis } from '../TooltipEllipsis';

const MUTATION_OBSERVER_OPTIONS: MutationObserverInit = { childList: true, subtree: true, characterData: true };

/**
 * Breadcrumbs consist of a list of links that help a user visualize a page's location
 * within the hierarchical structure of a website, and allow navigation up to any of its "ancestors".
 */
export const Breadcrumbs = (inProps: BreadcrumbsProps) => {
  const {
    children,
    className,
    style,
    iconButtonMore = <IconDotsHorizontal2LineW300 />,
    labelButtonMore,
  } = useDefaultProps({ props: inProps, name: 'ESBreadcrumbs' });

  const [lastIndex, setLastIndex] = useState(Children.count(children) - 1);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const ref = useRef<HTMLOListElement | null>(null);

  const onOpenMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const onCloseMenu = () => {
    setAnchorEl(null);
  };

  const onResize = () => {
    if (typeof window !== 'undefined' && ref.current) {
      let width = 0;
      const nodes = ref.current.querySelectorAll<HTMLElement>('.es-breadcrumb:not(.es-breadcrumbs__button-more)');
      const button = ref.current.querySelector<HTMLElement>('.es-breadcrumbs__button-more');

      nodes.forEach((item) => {
        item.style.display = 'flex';
        width += item.offsetWidth;
      });

      if (button && width > ref.current.offsetWidth) {
        button.style.display = 'flex';
        width += button.offsetWidth;
      }

      let i = 1;

      while (width > ref.current.offsetWidth && i < nodes.length - 1) {
        width -= nodes[i].offsetWidth;
        i++;
      }

      for (let j = 1; j < i; j++) {
        nodes[j].style.display = 'none';
      }

      if (button) {
        button.style.display = i > 1 ? 'flex' : 'none';
      }

      onCloseMenu();
      setLastIndex(i);
    }
  };

  useResizeObserver(ref, onResize);
  useMutationObserver(ref, onResize, MUTATION_OBSERVER_OPTIONS);

  useEnhancedEffect(() => {
    onResize();
  }, [children]);

  return (
    <nav className={clsx('es-breadcrumbs', className)} style={style}>
      <ol
        ref={ref}
        itemScope
        className={clsx('es-breadcrumbs__list', open && 'es-breadcrumbs__list--open')}
        itemType="https://schema.org/BreadcrumbList"
      >
        {Children.map(children, (child, idx) => {
          if (!isValidElement(child)) {
            return null;
          }

          const item = cloneElement(child, {
            position: (idx + 1).toString(),
            shouldFirstShrink: lastIndex >= Children.count(children) - 1,
            style: { display: idx > 0 && idx < lastIndex ? 'none' : 'flex' },
          } as { position: string; shouldFirstShrink: boolean; style: CSSProperties });

          return (
            <Fragment key={idx}>
              {item}

              {idx === 0 && (
                <Breadcrumb
                  aria-label={labelButtonMore}
                  className="es-breadcrumbs__button-more"
                  style={{ display: lastIndex > 1 ? 'flex' : 'none' }}
                  onClick={onOpenMenu}
                >
                  {iconButtonMore}
                </Breadcrumb>
              )}
            </Fragment>
          );
        })}
      </ol>

      <Menu anchorEl={anchorEl} className="es-breadcrumbs__menu" open={open} onClose={onCloseMenu}>
        {Children.map(children, (child, idx) => {
          if (!isValidElement(child)) {
            return null;
          }

          const { children, ...rest } = child.props as Record<string, any>;

          if (idx >= 1 && idx < lastIndex) {
            return (
              <TooltipEllipsis
                arrow
                disableInteractive
                slotProps={{ popper: { className: 'es-breadcrumbs__tooltip' } }}
                title={<span className="caption">{children}</span>}
              >
                {({ ref, childrenRef }) => (
                  <MenuItem
                    ref={ref as React.Ref<HTMLLIElement>}
                    className={clsx('es-breadcrumbs__menu-item')}
                    size="100"
                    {...rest}
                  >
                    <span ref={childrenRef} style={{ textWrap: 'nowrap' }}>
                      {children}
                    </span>
                  </MenuItem>
                )}
              </TooltipEllipsis>
            );
          }

          return null;
        })}
      </Menu>
    </nav>
  );
};
