import { ChangeEvent, CSSProperties, ReactNode, Ref } from 'react';

import { TransitionProps } from '../../transitions';

export type DropzoneOverlayFileError = 'file-too-large' | 'file-invalid-type' | 'too-many-files';

export type DropzoneOverlayFileRejection = {
  file: File;
  errors: DropzoneOverlayFileError[];
};

export interface DropzoneOverlayProps {
  ref?: Ref<HTMLDivElement>;
  /** Class applied to the root element. */
  className?: string;
  /** Style applied to the root element. */
  style?: CSSProperties;

  /** Heading text. */
  heading?: string;
  /** Subheading text. */
  subheading?: string;
  /** Icon to display with heading. */
  icon?: ReactNode;
  /** Allow multiple files. */
  multiple?: boolean;
  /** Accepted file types.
   * @default '*'
   */
  accept?: string;
  /** Maximum file size (in bytes). */
  maxSize?: number;
  /** Callback fired when files were accepted. */
  onChange?: (event: ChangeEvent<unknown>, files: File[]) => void;
  /** Callback fired when files were rejected. */
  onReject?: (event: ChangeEvent<unknown>, rejections: DropzoneOverlayFileRejection[]) => void;
  /** Props applied to the transition element. */
  TransitionProps?: TransitionProps;
}
