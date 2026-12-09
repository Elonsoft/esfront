import { CSSProperties, ReactNode, Ref } from 'react';

export type MasonryTolerance = number | 'normal' | 'infinite';

export interface MasonryProps {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;

  /** Class applied to the root element. */
  className?: string;
  /** Style applied to the root element. */
  style?: CSSProperties;

  /**
   * The number of lanes.
   * @default 4
   */
  columns?: number;

  /**
   * Tie threshold used when choosing a lane. A number of pixels, `'normal'` or `'infinite'`.
   * @default 'normal'
   */
  tolerance?: MasonryTolerance;

  /** The column gap in pixels. Omit it to use `gap-x-*` utilities. */
  gapX?: number;

  /** The row gap in pixels. Omit it to use `gap-y-*` utilities. */
  gapY?: number;
}
