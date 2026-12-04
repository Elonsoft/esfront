'use client';

import { memo, RefAttributes } from 'react';

import { SFSSearchProps } from './SFSSearch.types';

import clsx from 'clsx';

import { IconCloseLineW350, IconMagnify2LineW400 } from '../../../icons';
import { useDefaultProps } from '../../../theming';
import { Button } from '../../Button';
import { FormFieldAdornment } from '../../FormField';
import { TextField } from '../../TextField';
import { Tooltip } from '../../Tooltip';

/**
 * @see `SFS`
 */
export const SFSSearch = memo(function SFSSearch({ ref, ...inProps }: SFSSearchProps & RefAttributes<HTMLDivElement>) {
  const {
    className,
    style,
    onClear,
    ariaLabel,
    labelClear,
    placeholder,
    iconClear = <IconCloseLineW350 />,
    iconSearch = <IconMagnify2LineW400 />,
    TooltipProps,
    ...props
  } = useDefaultProps({
    props: inProps,
    name: 'ESSFSSearch',
  });

  return (
    <div ref={ref} className={clsx('es-sfs-search', className)} style={style}>
      <TextField
        {...props}
        fullWidth
        aria-label={ariaLabel}
        className="es-sfs-search__input"
        endAdornment={
          onClear && (
            <FormFieldAdornment position="end">
              <Tooltip disableInteractive enterDelay={300} enterNextDelay={300} title={labelClear} {...TooltipProps}>
                <Button
                  disableTouchRipple
                  aria-label={labelClear}
                  className="es-sfs-search__clear"
                  color="mono-a"
                  size="300"
                  onClick={onClear}
                >
                  {iconClear}
                </Button>
              </Tooltip>
            </FormFieldAdornment>
          )
        }
        placeholder={placeholder}
        size="400"
        startAdornment={<FormFieldAdornment position="start">{iconSearch}</FormFieldAdornment>}
        variant="outlined"
      />
    </div>
  );
});
