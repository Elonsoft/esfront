'use client';

import { RefAttributes } from 'react';

import { LinearProgressProps } from './LinearProgress.types';

import clsx from 'clsx';

import { useDefaultProps } from '../../theming';

/** Express an unspecified wait time or display the length of a process. */
export const LinearProgress = ({ ref, ...inProps }: LinearProgressProps & RefAttributes<HTMLButtonElement>) => {
  const props = useDefaultProps({ props: inProps, name: 'ESLinearProgress' });

  const { className, width = 4, color = 'primary', value, valueBuffer, variant = 'indeterminate', ...other } = props;

  const rootProps: {
    'aria-valuenow'?: number;
    'aria-valuemin'?: number;
    'aria-valuemax'?: number;
  } = {};
  const inlineStyles = { bar1: {}, bar2: {}, dashed: {} };

  if (variant === 'determinate' || variant === 'buffer') {
    if (value !== undefined && Number.isFinite(value)) {
      rootProps['aria-valuenow'] = Math.min(100, Math.max(0, value));
      rootProps['aria-valuemin'] = 0;
      rootProps['aria-valuemax'] = 100;
    }

    if (value !== undefined) {
      if (value <= 100) {
        const transform = value - 100;
        inlineStyles.bar1 = { transform: `translateX(${transform}%)` };
      }
    }

    if (valueBuffer !== undefined) {
      if (valueBuffer <= 100) {
        const transform = (valueBuffer || 0) - 100;
        inlineStyles.bar2 = { transform: `translateX(${transform}%)` };
      }
    }
  }

  if (variant === 'buffer') {
    if (value !== undefined) {
      const transform = value;
      inlineStyles.dashed = { transform: `translateX(${transform}%)` };
    }

    if (valueBuffer !== undefined) {
      const transform = valueBuffer;
      inlineStyles.dashed = { transform: `translateX(${transform}%)` };
    }
  }

  return (
    <span
      className={clsx(
        'es-linear-progress',
        `es-linear-progress--color--${color}`,
        `es-linear-progress--variant--${variant}`,
        className
      )}
      role="progressbar"
      style={
        {
          '--es-linear-progress-width': `${width}px`,
        } as React.CSSProperties
      }
      {...rootProps}
      ref={ref}
      {...other}
    >
      {variant === 'buffer' ? (
        <span
          className={clsx('es-linear-progress__dashed', `es-linear-progress__dashed--color--${color}`)}
          style={inlineStyles.dashed}
        />
      ) : null}
      <span
        className={clsx(
          'es-linear-progress__bar1',
          `es-linear-progress__bar1--color--${color}`,
          `es-linear-progress__bar1--variant--${variant}`
        )}
        style={inlineStyles.bar1}
      />
      {valueBuffer && (
        <span
          className={clsx(
            'es-linear-progress__bar2',
            `es-linear-progress__bar2--color--${color}`,
            `es-linear-progress__bar2--variant--${variant}`
          )}
          style={inlineStyles.bar2}
        />
      )}
    </span>
  );
};
