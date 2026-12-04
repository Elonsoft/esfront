import { CSSProperties, ReactNode, Ref } from 'react';

export interface CrossLineProps {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;

  /** Class applied to the root element. */
  className?: string;
  /** Style applied to the root element. */
  style?: CSSProperties;
}
