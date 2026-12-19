import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ButtonBase } from './ButtonBase';

describe('ButtonBase keyboard activation', () => {
  it('activates non-native button with Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ButtonBase component="div" role="button" tabIndex={0} onClick={onClick}>
        Action
      </ButtonBase>
    );

    const button = screen.getByRole('button', { name: 'Action' });
    button.focus();

    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('does not activate disabled non-native button with Enter or Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <ButtonBase disabled component="div" role="button" tabIndex={0} onClick={onClick}>
        Disabled Action
      </ButtonBase>
    );

    const button = screen.getByRole('button', { name: 'Disabled Action' });
    button.focus();

    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('respects preventDefault and modifier keys on Space activation', () => {
    const onClick = vi.fn();
    const onKeyDown = vi.fn((event: React.KeyboardEvent) => {
      event.preventDefault();
    });

    const { rerender } = render(
      <ButtonBase component="div" role="button" tabIndex={0} onClick={onClick} onKeyDown={onKeyDown}>
        Prevented
      </ButtonBase>
    );

    const button = screen.getByRole('button', { name: 'Prevented' });
    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.keyUp(button, { key: ' ' });
    expect(onClick).not.toHaveBeenCalled();

    rerender(
      <ButtonBase component="div" role="button" tabIndex={0} onClick={onClick}>
        Prevented
      </ButtonBase>
    );

    fireEvent.keyDown(button, { key: ' ', ctrlKey: true });
    fireEvent.keyUp(button, { key: ' ', ctrlKey: true });
    expect(onClick).not.toHaveBeenCalled();
  });

  it('cancels pending Space activation if focus leaves before keyup', () => {
    const onClick = vi.fn();

    render(
      <ButtonBase component="div" role="button" tabIndex={0} onClick={onClick}>
        Cancelable
      </ButtonBase>
    );

    const button = screen.getByRole('button', { name: 'Cancelable' });
    fireEvent.keyDown(button, { key: ' ' });
    fireEvent.blur(button);
    fireEvent.keyUp(button, { key: ' ' });
    expect(onClick).not.toHaveBeenCalled();
  });
});
