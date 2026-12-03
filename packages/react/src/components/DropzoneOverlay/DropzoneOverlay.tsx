'use client';

import { ChangeEvent, DragEvent } from 'react';

import { DropzoneOverlayFileError, DropzoneOverlayFileRejection, DropzoneOverlayProps } from './DropzoneOverlay.types';

import clsx from 'clsx';

import { useDocumentEventListener, useDragOver } from '../../hooks';
import { useDefaultProps } from '../../theming';
import { validateFileType } from '../Dropzone/validateFileType';
import { Fade } from '../Fade';
import { Modal } from '../Modal';

/**
 * This component allows to select files by drag and drop on browser window.
 */
export const DropzoneOverlay = ({ ref, ...inProps }: DropzoneOverlayProps) => {
  const {
    className,
    style,
    heading,
    subheading,
    icon,
    multiple,
    accept = '*',
    maxSize,
    onChange,
    onReject,
    TransitionProps,
  } = useDefaultProps({
    props: inProps,
    name: 'ESDropzoneOverlay',
  });

  const { isDragOver: isDragOverDocument, ...callbacks } = useDragOver();

  /**
   * @param file File to validate.
   * @returns True if file size is less than maxSize, false otherwise.
   */
  const validateFileSize = (file: File): boolean => (maxSize ? maxSize >= file.size : true);

  const onFileList = (event: ChangeEvent<unknown>, files: FileList) => {
    let acceptedFiles: File[] = [];
    const rejectedFiles: DropzoneOverlayFileRejection[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const typeMatch = validateFileType(file, accept);
      const sizeMatch = validateFileSize(file);

      if (typeMatch && sizeMatch) {
        acceptedFiles.push(file);
      } else {
        const errors: DropzoneOverlayFileError[] = [];

        if (!typeMatch) {
          errors.push('file-invalid-type');
        }

        if (!sizeMatch) {
          errors.push('file-too-large');
        }

        rejectedFiles.push({
          file,
          errors,
        });
      }
    }

    if (!multiple && acceptedFiles.length > 1) {
      acceptedFiles.slice(1).forEach((file) => {
        rejectedFiles.push({
          file,
          errors: ['too-many-files'],
        });
      });

      acceptedFiles = [acceptedFiles[0]];
    }

    if (rejectedFiles.length) {
      onReject?.(event, rejectedFiles);
    }

    if (acceptedFiles.length) {
      onChange?.(event, acceptedFiles);
    }
  };

  const onDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const onDropzoneOverlayDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    callbacks.onDrop();

    if (event.dataTransfer) {
      onFileList(event, event.dataTransfer.files);
    }
  };

  useDocumentEventListener('dragenter', callbacks.onDragEnter);
  useDocumentEventListener('dragleave', callbacks.onDragLeave);
  useDocumentEventListener('drop', callbacks.onDrop);

  return (
    <Modal
      ref={ref}
      closeAfterTransition
      disableAutoFocus
      className={clsx('es-dropzone-overlay', className)}
      open={isDragOverDocument}
      style={style}
      onDragOver={onDragOver}
      onDrop={onDropzoneOverlayDrop}
    >
      <Fade in={isDragOverDocument} {...TransitionProps}>
        <div className="es-dropzone-overlay__content-wrapper">
          <div className="es-dropzone-overlay__content">
            <div className="es-dropzone-overlay__heading">
              {!!icon && <div className="es-dropzone-overlay__icon">{icon}</div>}
              {!!heading && <div className="es-dropzone-overlay__heading-text body200">{heading}</div>}
            </div>
            {!!subheading && <div className="es-dropzone-overlay__subheading caption">{subheading}</div>}
          </div>
        </div>
      </Fade>
    </Modal>
  );
};
