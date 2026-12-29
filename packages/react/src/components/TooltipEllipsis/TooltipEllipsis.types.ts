import { ReactElement, RefObject } from 'react';

import { TooltipProps } from '../Tooltip';

export interface TooltipEllipsisProps extends Omit<TooltipProps, 'children'> {
  children: (props: { ref: RefObject<HTMLElement | null>; childrenRef: RefObject<HTMLElement | null> }) => ReactElement;
}
