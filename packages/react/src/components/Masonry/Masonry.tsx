'use client';

import { CSSProperties } from 'react';

import { MasonryProps } from './Masonry.types';

import clsx from 'clsx';

import { useDefaultProps } from '../../theming';

/**
 * Lays out children in lanes, packing uneven items by their natural height while keeping DOM order.
 */
export const Masonry = ({ ref, ...inProps }: MasonryProps) => {
  const {
    children,
    className,
    style,
    columns = 4,
    tolerance = 'normal',
    gapX,
    gapY,
  } = useDefaultProps({ props: inProps, name: 'ESMasonry' });

  return (
    <div
      ref={ref}
      className={clsx('es-masonry', className)}
      style={
        {
          '--es-masonry-columns': columns,
          '--es-masonry-tolerance': typeof tolerance === 'number' ? `${tolerance}px` : tolerance,
          ...(gapX === undefined ? {} : { columnGap: `${gapX}px` }),
          ...(gapY === undefined ? {} : { rowGap: `${gapY}px` }),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
};
