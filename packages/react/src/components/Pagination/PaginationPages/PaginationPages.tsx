'use client';

import { memo, RefAttributes, useState } from 'react';

import { PaginationPagesProps } from './PaginationPages.types';

import clsx from 'clsx';

import { useDocumentEventListener, usePagination } from '../../../hooks';
import { useIsMacintosh } from '../../../hooks/useIsMacintosh';
import {
  IconArrowLeft2LineW300,
  IconArrowRight2LineW300,
  IconChevronLeftLineW400,
  IconChevronRightLineW400,
  IconDotsHorizontalLineW100,
} from '../../../icons';
import { useDefaultProps } from '../../../theming';
import { Button } from '../../Button';
import { ButtonBase } from '../../ButtonBase';
import { TextField } from '../../TextField';
import { Tooltip } from '../../Tooltip';
import { usePaginationContext } from '../Pagination.context';

const REGEX = /^[0-9]*$/;

/**
 * @see `Pagination`
 */
export const PaginationPages = memo(function PaginationPages({
  ref,
  ...inProps
}: PaginationPagesProps & RefAttributes<HTMLDivElement>) {
  const {
    className,
    style,
    boundaryCount,
    siblingCount,
    labelPrevPage,
    labelNextPage,
    labelPage,
    iconPrevPage = <IconChevronLeftLineW400 />,
    iconNextPage = <IconChevronRightLineW400 />,
    iconEllipsis = <IconDotsHorizontalLineW100 />,
    iconTooltipPrevPage = <IconArrowLeft2LineW300 />,
    iconTooltipNextPage = <IconArrowRight2LineW300 />,
    slots,
    slotProps,
    ...props
  } = useDefaultProps({
    props: inProps,
    name: 'ESPaginationPages',
  });

  const { count, itemsPerPage, page, onPageChange } = usePaginationContext();
  const isMacintosh = useIsMacintosh();

  const [state, setState] = useState('');

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (REGEX.test(event.target.value)) {
      setState(event.target.value);
    }
  };

  const onKeyPress = (event: React.KeyboardEvent) => {
    const inputValue = (event.target as HTMLInputElement).value;

    if (event.key === 'Enter' && inputValue) {
      onPageChange(Math.min(Math.ceil(count / itemsPerPage), Math.max(1, +state)));
      setState('');
    }
  };

  const onPaginationPageChange = (event: React.ChangeEvent<unknown>, page: number | null) => {
    if (page) {
      onPageChange(page);
    }
  };

  useDocumentEventListener('keydown', (event) => {
    if (!event.metaKey && !event.ctrlKey) {
      return;
    }

    const target = event.target as HTMLElement;

    if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
      return;
    }

    if (event.key === 'ArrowLeft') {
      onPageChange(Math.max(1, page - 1));
    } else if (event.key === 'ArrowRight') {
      onPageChange(Math.min(Math.ceil(count / itemsPerPage), page + 1));
    }
  });

  const { items } = usePagination({
    boundaryCount,
    page,
    count: Math.ceil(count / itemsPerPage),
    ...props,
    componentName: 'Pagination',
    siblingCount,
    onChange: onPaginationPageChange,
  });

  return (
    <div ref={ref} className={clsx('es-pagination-pages', className)} style={style}>
      <ul className="es-pagination-pages__pagination">
        {items.map((item) => {
          const {
            className: itemClassName,
            onClick: itemOnClick,
            ...itemProps
          } = slotProps?.[item.type as keyof typeof slotProps]?.(item) || {};

          return (
            <li key={`${item.type}${item.page}`} className="es-pagination-pages__item">
              {item.type === 'previous' || item.type === 'next' ? (
                <Button
                  aria-label={`${item.type === 'next' ? labelNextPage : labelPrevPage}`}
                  className={clsx('es-pagination-pages__button', itemClassName)}
                  disabled={item.disabled}
                  size="400"
                  {...itemProps}
                  component={(item.type === 'next' ? slots?.next : slots?.previous) ?? 'button'}
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                    item.onClick(event);
                    itemOnClick?.(event);
                  }}
                >
                  {item.type === 'next' ? iconNextPage : iconPrevPage}
                </Button>
              ) : item.type === 'start-ellipsis' || item.type === 'end-ellipsis' ? (
                <div className="es-pagination-pages__ellipsis">{iconEllipsis}</div>
              ) : (
                <Tooltip
                  arrow
                  placement="top"
                  slotProps={{ popper: { className: 'es-pagination-pages__tooltip' } }}
                  title={
                    <>
                      {iconTooltipPrevPage} {isMacintosh ? '⌘' : 'Ctrl'} {iconTooltipNextPage}
                    </>
                  }
                >
                  <ButtonBase
                    className={clsx(
                      'es-pagination-pages__pagination-item',
                      item.selected && 'es-pagination-pages__pagination-item--selected',
                      'caption',
                      itemClassName
                    )}
                    data-selected={item.selected}
                    disabled={item.disabled}
                    {...itemProps}
                    component={slots?.page ?? 'button'}
                    onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                      item.onClick(event);
                      itemOnClick?.(event);
                    }}
                  >
                    {item.page}
                  </ButtonBase>
                </Tooltip>
              )}
            </li>
          );
        })}
      </ul>
      <TextField
        className="es-pagination-pages__text-field"
        placeholder={`${page} ${labelPage}`}
        size="400"
        type="text"
        value={state}
        variant="outlined"
        onChange={onChange}
        onKeyPress={onKeyPress}
      />
    </div>
  );
});
