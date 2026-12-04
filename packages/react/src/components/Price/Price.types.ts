import { CSSProperties } from 'react';

export interface PriceProps {
  children: number;
  /** The currency to use in formatting. Possible values are the ISO 4217 currency codes. */
  currency: string;

  /** Class applied to the root element. */
  className?: string;
  /** Style applied to the root element. */
  style?: CSSProperties;

  /**
   * If true, the price is old.
   * @deprecated Use the `CrossLine` component instead.
   */
  old?: boolean;

  /** A string with a BCP 47 language tag, or an array of such strings. */
  locales?: Intl.LocalesArgument;
  /** The minimum number of fraction digits to use. */
  minimumFractionDigits?: number;
  /** The maximum number of fraction digits to use. */
  maximumFractionDigits?: number;

  /** If true, the microdata meta tags will not be rendered. */
  disableMicrodata?: boolean;
}
