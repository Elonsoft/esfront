import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Dialog } from './Dialog';
import { DialogTitle } from './DialogTitle';

import { BottomSheet } from '../BottomSheet';

describe.each([
  ['Dialog', Dialog],
  ['BottomSheet', BottomSheet],
] as const)('%s labelling', (_, Component) => {
  it('does not point to a missing title when no label ID is provided', () => {
    render(
      <Component open>
        <DialogTitle>Delete item</DialogTitle>
      </Component>
    );

    expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-labelledby');
  });

  it('uses the supplied title and description', () => {
    render(
      <Component open aria-describedby="details" aria-labelledby="title">
        <h2 id="title">Delete item</h2>
        <p id="details">This cannot be undone.</p>
      </Component>
    );

    expect(screen.getByRole('dialog', { name: 'Delete item' })).toHaveAccessibleDescription('This cannot be undone.');
  });
});
