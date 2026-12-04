'use client';

import { memo, RefAttributes, useState } from 'react';

import { SFSFiltersProps } from './SFSFilters.types';

import clsx from 'clsx';

import { IconCloseLineW600, IconFilterLineW300 } from '../../../icons';
import { useDefaultProps } from '../../../theming';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { Tooltip } from '../../Tooltip';
import { SFSButton } from '../SFSButton';

/**
 * @see `SFS`
 */
export const SFSFilters = memo(function SFSFilters({
  ref,
  ...inProps
}: SFSFiltersProps & RefAttributes<HTMLDivElement>) {
  const {
    children,
    button,

    className,
    style,

    count,
    onReset,

    labelButton,
    labelHeader,
    labelClose,
    labelReset,

    iconFilters = <IconFilterLineW300 />,
    iconClose = <IconCloseLineW600 />,

    FooterProps,

    TooltipProps,
  } = useDefaultProps({
    props: inProps,
    name: 'ESSFSFilters',
  });

  const [isOpen, setOpen] = useState(false);

  const onClose = () => {
    setOpen(false);
  };

  const onOpen = () => {
    setOpen(true);
  };

  const filtersButton = (
    <Tooltip
      disableInteractive
      title={labelButton}
      {...TooltipProps}
      slotProps={{
        ...TooltipProps?.slotProps,
        popper: {
          ...TooltipProps?.slotProps?.popper,
          className: clsx('sm:hidden', TooltipProps?.slotProps?.popper?.className),
        },
      }}
    >
      <SFSButton active={!!count} className="es-sfs-filters__button" onClick={onOpen}>
        <span className="body100">{labelButton}</span>
        {iconFilters}
        {!!count && <span className="es-sfs-button-badge es-sfs-filters__button-badge mini200">{count}</span>}
      </SFSButton>
    </Tooltip>
  );

  return (
    <div ref={ref} className={clsx(className, 'es-sfs-filters')} style={style}>
      {button ? button({ open: isOpen, setOpen }) : filtersButton}
      <Drawer anchor="right" className="es-sfs-filters__drawer" open={isOpen} onClose={onClose}>
        <div className="es-sfs-filters__header h5">
          {labelHeader}
          <Button
            aria-label={labelClose}
            className="es-sfs-filters__close-button"
            color="tertiary"
            size="500"
            onClick={onClose}
          >
            {iconClose}
          </Button>
        </div>

        <div className="es-sfs-filters__container">{children}</div>

        {count ? (
          <div className="es-sfs-filters__footer">
            {FooterProps ? (
              FooterProps.children
            ) : (
              <Button
                fullWidth
                className="es-sfs-filters__reset-button"
                color="error"
                size="600"
                variant="outlined"
                onClick={onReset}
              >
                {labelReset}
              </Button>
            )}
          </div>
        ) : null}
      </Drawer>
    </div>
  );
});
