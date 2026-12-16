import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Sidenav } from './Sidenav';
import { useSidenavContext } from './Sidenav.context';

const Drawer = () => <div />;

describe('Sidenav', () => {
  it('attaches and updates the Escape handler when onClose changes', () => {
    const firstOnClose = vi.fn();
    const secondOnClose = vi.fn();

    const { rerender } = render(
      <Sidenav open>
        <div />
        <Drawer />
      </Sidenav>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstOnClose).not.toHaveBeenCalled();

    rerender(
      <Sidenav open onClose={firstOnClose}>
        <div />
        <Drawer />
      </Sidenav>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstOnClose).toHaveBeenCalledTimes(1);

    rerender(
      <Sidenav open onClose={secondOnClose}>
        <div />
        <Drawer />
      </Sidenav>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstOnClose).toHaveBeenCalledTimes(1);
    expect(secondOnClose).toHaveBeenCalledTimes(1);

    rerender(
      <Sidenav open onClose={undefined}>
        <div />
        <Drawer />
      </Sidenav>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstOnClose).toHaveBeenCalledTimes(1);
    expect(secondOnClose).toHaveBeenCalledTimes(1);
  });

  it('updates SidenavContext onClose when only onClose changes', () => {
    const observed: Array<(() => void) | undefined> = [];

    const Consumer = () => {
      const { onClose } = useSidenavContext();
      observed.push(onClose);
      return null;
    };

    const firstOnClose = vi.fn();
    const secondOnClose = vi.fn();

    const { rerender } = render(
      <Sidenav open>
        <Consumer />
        <Drawer />
      </Sidenav>
    );

    expect(observed.at(-1)).toBeUndefined();

    rerender(
      <Sidenav open onClose={firstOnClose}>
        <Consumer />
        <Drawer />
      </Sidenav>
    );

    expect(observed.at(-1)).toBe(firstOnClose);

    rerender(
      <Sidenav open onClose={secondOnClose}>
        <Consumer />
        <Drawer />
      </Sidenav>
    );

    expect(observed.at(-1)).toBe(secondOnClose);
  });
});
