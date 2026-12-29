import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Tab, Tabs } from '.';

describe('Tabs keyboard navigation', () => {
  it('moves focus with Home and End without changing the selection by default', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { getAllByRole } = render(
      <Tabs value={1} onChange={onChange}>
        <Tab label="First" />
        <Tab label="Second" />
        <Tab label="Third" />
      </Tabs>
    );
    const [first, second, third] = getAllByRole('tab');

    await user.tab();
    expect(second).toHaveFocus();
    await user.keyboard('{Home}');
    expect(first).toHaveFocus();
    await user.keyboard('{End}');
    expect(third).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('skips disabled tabs at both ends when selection follows focus', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { getAllByRole } = render(
      <Tabs selectionFollowsFocus value={2} onChange={onChange}>
        <Tab disabled label="First" />
        <Tab label="Second" />
        <Tab label="Third" />
        <Tab label="Fourth" />
        <Tab aria-disabled="true" label="Fifth" />
      </Tabs>
    );
    const tabs = getAllByRole('tab');

    await user.tab();
    await user.keyboard('{End}');
    expect(tabs[3]).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 3);
    await user.keyboard('{Home}');
    expect(tabs[1]).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 1);

    await user.keyboard('{ArrowLeft}');
    expect(tabs[3]).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveFocus();
  });
});
