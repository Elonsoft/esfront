import { CSSProperties, ReactNode } from 'react';

import { TooltipProps } from '../Tooltip';

export interface ChipsProps {
  children?: ReactNode;

  /** Class applied to the root element. */
  className?: string;
  /** Style applied to the root element. */
  style?: CSSProperties;

  /** The amount of visible lines.
   * @default 1
   */
  maxLines?: number;

  /** Text for the hide button. */
  labelHide?: ReactNode;
  /** Text for the show button aria-label and tooltip. */
  labelShow?: string;

  /** Icon for the hide button. */
  iconHide?: ReactNode;
  /** Icon for the show button. */
  iconShow?: ReactNode;

  /** Props applied to the button Tooltip component. */
  TooltipProps?: Partial<Omit<TooltipProps, 'children'>>;
}
