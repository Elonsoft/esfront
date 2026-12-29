import { ComponentProps, RefObject, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react-vite';

import { TooltipEllipsis } from './TooltipEllipsis';

type Args = ComponentProps<typeof TooltipEllipsis>;

const meta: Meta<Args> = {
  tags: ['autodocs'],
  component: TooltipEllipsis,
  parameters: {
    references: ['TooltipEllipsis', 'Tooltip'],
  },
  argTypes: {
    children: {
      table: {
        disable: true,
      },
    },
    arrowIconMapping: {
      table: {
        disable: true,
      },
    },
    PopperComponent: {
      table: {
        disable: true,
      },
    },
    PopperProps: {
      table: {
        disable: true,
      },
    },
    slots: {
      table: {
        disable: true,
      },
    },
    slotProps: {
      table: {
        disable: true,
      },
    },
    TransitionComponent: {
      table: {
        disable: true,
      },
    },
    TransitionProps: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    title: 'This text does not fit the available width',
  },
};

export default meta;

type Story = StoryObj<Args>;

const TEXT = 'This text does not fit the available width';

export const Demo: Story = {
  render: function Render(args) {
    const [width, setWidth] = useState(180);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          Width
          <input
            max="360"
            min="80"
            type="range"
            value={width}
            onChange={(event) => setWidth(Number(event.target.value))}
          />
          <span>{width}px</span>
        </label>
        <div style={{ width, maxWidth: '100%' }}>
          <TooltipEllipsis {...args}>
            {({ ref, childrenRef }) => (
              <div
                ref={ref as RefObject<HTMLDivElement | null>}
                style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
              >
                <span ref={childrenRef as RefObject<HTMLSpanElement | null>}>{TEXT}</span>
              </div>
            )}
          </TooltipEllipsis>
        </div>
      </div>
    );
  },
};
