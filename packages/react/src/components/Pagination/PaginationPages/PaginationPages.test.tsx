import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PaginationPages } from './PaginationPages';

import { Pagination } from '../Pagination';

const renderPagination = (onPageChange: (page: number) => void) => (
  <Pagination count={100} itemsPerPage={10} page={5} onItemsPerPageChange={vi.fn()} onPageChange={onPageChange}>
    <PaginationPages labelNextPage="Next" labelPage="Page" labelPrevPage="Previous" />
  </Pagination>
);

describe('PaginationPages', () => {
  it('ignores the shortcut from editable elements', () => {
    const onPageChange = vi.fn();

    const { getByPlaceholderText, getByRole } = render(
      <>
        {renderPagination(onPageChange)}
        <input aria-label="Editor" />
      </>
    );

    fireEvent.keyDown(getByRole('textbox', { name: 'Editor' }), { ctrlKey: true, key: 'ArrowLeft' });
    fireEvent.keyDown(getByPlaceholderText('5 Page'), { ctrlKey: true, key: 'ArrowLeft' });

    expect(onPageChange).not.toHaveBeenCalled();
  });
});
