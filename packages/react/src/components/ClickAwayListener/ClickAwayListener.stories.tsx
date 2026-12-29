import { ComponentProps, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { ClickAwayListener } from './ClickAwayListener';

import { Button } from '../Button';
import { Popover } from '../Popover';

type Args = ComponentProps<typeof ClickAwayListener>;

const meta: Meta<Args> = {
  tags: ['autodocs'],
  component: ClickAwayListener,
  parameters: {
    references: ['ClickAwayListener'],
  },
  argTypes: {
    children: {
      table: {
        disable: true,
      },
    },
    onClickAway: {
      table: {
        disable: true,
      },
    },
    mouseEvent: {
      control: { type: 'select' },
      options: ['onClick', 'onMouseDown', 'onMouseUp', 'onPointerDown', 'onPointerUp', false],
    },
    touchEvent: {
      control: { type: 'select' },
      options: ['onTouchStart', 'onTouchEnd', false],
    },
  },
  args: {
    mouseEvent: 'onClick',
    touchEvent: 'onTouchEnd',
    disableReactTree: false,
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Demo: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [awayClicks, setAwayClicks] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
        <ClickAwayListener
          {...args}
          onClickAway={() => {
            setOpen(false);
            setAwayClicks((value) => value + 1);
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              border: '1px solid var(--es-mono-a-a150)',
              borderRadius: '8px',
            }}
          >
            <Button color="primary" variant="contained" onClick={() => setOpen((value) => !value)}>
              {open ? 'Close' : 'Open'}
            </Button>
            {open && <span>Click outside this box to trigger onClickAway.</span>}
          </div>
        </ClickAwayListener>
        <span>Away clicks: {awayClicks}</span>
      </div>
    );
  },
};

export const PortaledContent: Story = {
  render: function Render(args) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [awayClicks, setAwayClicks] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
        <ClickAwayListener
          {...args}
          onClickAway={() => {
            setAnchorEl(null);
            setAwayClicks((value) => value + 1);
          }}
        >
          <div style={{ display: 'inline-flex' }}>
            <Button
              color="primary"
              variant="contained"
              onClick={(event) => setAnchorEl(anchorEl ? null : event.currentTarget)}
            >
              Toggle popover
            </Button>
            <Popover
              anchorEl={anchorEl}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              open={!!anchorEl}
              onClose={() => setAnchorEl(null)}
            >
              <div style={{ padding: '16px' }}>
                This content is portaled. It counts as inside while disableReactTree is false.
              </div>
            </Popover>
          </div>
        </ClickAwayListener>
        <span>Away clicks: {awayClicks}</span>
      </div>
    );
  },
};
