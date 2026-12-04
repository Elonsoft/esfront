'use client';

import { CrossLineProps } from './CrossLine.types';

import clsx from 'clsx';

import { useDefaultProps } from '../../theming';

/**
 * Draws a line across its content.
 */
export const CrossLine = ({ ref, ...inProps }: CrossLineProps) => {
  const { children, className, style } = useDefaultProps({ props: inProps, name: 'ESCrossLine' });

  return (
    <div ref={ref} className={clsx(className, 'es-cross-line')} style={style}>
      {children}
    </div>
  );
};
